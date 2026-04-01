import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { isValidRoute } from "../shared/valid-routes";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.use(express.static(distPath, {
    maxAge: "1y",
    immutable: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith(".html")) {
        res.setHeader("Cache-Control", "no-cache");
      }
    },
  }));

  app.use("/{*path}", (req, res) => {
    const indexFile = path.resolve(distPath, "index.html");
    if (isValidRoute(req.path)) {
      res.sendFile(indexFile);
    } else {
      res.status(404).sendFile(indexFile);
    }
  });
}
