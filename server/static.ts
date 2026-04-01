import express, { type Express } from "express";
import fs from "fs";
import path from "path";

const validRoutes = new Set([
  "/", "/contact", "/careers", "/locations", "/blog", "/privacy", "/returns", "/thanks",
  "/mtr02", "/sl101", "/dl301", "/tl001", "/deliveror-d", "/expressor-t",
  "/at570", "/at552", "/at563", "/as673", "/as600", "/ad737", "/ad759", "/ad755",
  "/arisun", "/rbp", "/dynamo", "/aplus", "/pirelli",
  "/h89evo", "/r89", "/h94", "/fh01", "/mg89", "/g02pro", "/fg01",
  "/r89-drive", "/h89-evo-drive", "/h94-drive", "/h89-trailer", "/fh01-energy",
  "/r02-proway-steer", "/fr01", "/r02-profuel-steer", "/r89-cs-drive",
  "/r02-proway-drive", "/tr01", "/r02-profuel-drive", "/r02-trailer-225",
  "/h89-reg-trailer", "/fh15", "/r02-trailer-175", "/u02-urban-e-pro",
  "/mc01", "/g02-multiaxle", "/fg85", "/g02-off-drive", "/tg01", "/tg85",
  "/s02-pista", "/ps22-pista", "/tq01",
  "/firestone", "/fs591", "/bridgestone", "/r213-ecopia",
  "/yokohama", "/ry617", "/continental", "/ecoplus-hs3",
  "/privacy-policy", "/return-policy", "/thank-you",
  "/firestone-fs591", "/bridgestone-r213-ecopia", "/yokohama-ry617",
  "/continental-ecoplus-hs3", "/u02-urban-e-pro-multiaxle",
  "/g02-on-off-multiaxle", "/g02-on-off-drive", "/h89-regional-trailer",
  "/r02-pro-trailer-225", "/r02-pro-trailer-175-195",
]);

const dynamicPrefixes = ["/blog/", "/truck-tires/"];

function isValidRoute(pathname: string): boolean {
  if (validRoutes.has(pathname)) return true;
  for (const prefix of dynamicPrefixes) {
    if (pathname.startsWith(prefix) && pathname.length > prefix.length) return true;
  }
  return false;
}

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
