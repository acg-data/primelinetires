import express, { type Request, Response, NextFunction } from "express";
import compression from "compression";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import { dynamicRenderingMiddleware } from "./dynamic-rendering";
import path from "path";
import fs from "fs";
import { isValidRoute } from "../shared/valid-routes";

const app = express();
const httpServer = createServer(app);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(compression());

// Keep previously shared form links working without collecting visitor details.
app.get("/brochure", (_req, res) => {
  res.redirect(302, "/quick-brochure");
});

// Direct brochure access — streams PDF inline so browser displays it without downloading
app.get(["/quick-brochure", "/prime-line-tires-brochure.pdf", "/prime-line-tires-brochure-short.pdf", "/prime-line-tires-quick.pdf"], (_req, res) => {
  const pdfPath = path.join(process.cwd(), "attached_assets", "Prime_Line_Tires-_BROCHURE_1792438054840.pdf");
  let stat: fs.Stats;
  try {
    stat = fs.statSync(pdfPath);
  } catch {
    return res.status(404).send("Brochure not available.");
  }
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Disposition", 'inline; filename="prime-line-tires-brochure.pdf"');
  res.setHeader("Content-Length", String(stat.size));
  const stream = fs.createReadStream(pdfPath);
  stream.on("error", () => {
    if (!res.headersSent) res.status(500).send("Error reading brochure.");
  });
  stream.pipe(res);
});

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false }));

// Redirect www to non-www (301 permanent redirect)
app.use((req, res, next) => {
  if (req.headers.host?.startsWith("www.")) {
    return res.redirect(301, "https://primelinetiresinc.com" + req.url);
  }
  next();
});

// Redirect index.html and index.php to root (301)
app.use((req, res, next) => {
  if (req.path === "/index.html" || req.path === "/index.php") {
    return res.redirect(301, "/");
  }
  next();
});

// Redirect trailing slashes to non-trailing slash (301)
app.use((req, res, next) => {
  if (req.path !== "/" && req.path.endsWith("/") && !req.path.startsWith("/api")) {
    const cleanPath = req.path.replace(/\/+$/, "");
    const query = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
    return res.redirect(301, cleanPath + query);
  }
  next();
});

// Canonicalize page URLs only. Asset/module query parameters (such as Vite's
// ?import, ?url and ?t=) are functional and must reach the asset server intact.
app.use((req, res, next) => {
  if (isValidRoute(req.path) && req.url.includes("?")) {
    const qIndex = req.url.indexOf("?");
    const queryString = req.url.slice(qIndex + 1);
    if (queryString) {
      const allowedParams = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid"]);
      const params = new URLSearchParams(queryString);
      const cleanParams = new URLSearchParams();
      let hasDisallowed = false;
      params.forEach((value, key) => {
        if (allowedParams.has(key)) {
          cleanParams.set(key, value);
        } else {
          hasDisallowed = true;
        }
      });
      if (hasDisallowed) {
        const cleanUrl = cleanParams.toString() ? `${req.path}?${cleanParams}` : req.path;
        return res.redirect(301, cleanUrl);
      }
    }
  }
  next();
});

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  await registerRoutes(httpServer, app);

  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    console.error("Internal Server Error:", err);

    if (res.headersSent) {
      return next(err);
    }

    return res.status(status).json({ message });
  });

  // Dynamic rendering middleware for SEO - serves pre-rendered HTML to bots
  // Only enable in production to avoid Playwright memory issues in development
  if (process.env.NODE_ENV === "production") {
    app.use(dynamicRenderingMiddleware());
  }

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (process.env.NODE_ENV === "production") {
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || "5000", 10);
  httpServer.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${port}`);
    },
  );
})();
