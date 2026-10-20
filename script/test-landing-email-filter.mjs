import { build } from "esbuild";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import express from "express";
import { createServer } from "node:http";

// Exercise the real HTTP handler with email mocked before any credentials are read.
const dir = await mkdtemp(join(tmpdir(), "landing-email-test-"));
let server;
try {
  const output = join(dir, "routes.mjs");
  await build({
    entryPoints: ["server/routes.ts"], outfile: output, bundle: true,
    platform: "node", format: "esm",
    plugins: [{
      name: "mock-email",
      setup(build) {
        build.onLoad({ filter: /server\/email\.ts$/ }, () => ({
          contents: `
            export async function sendLandingQuoteEmail(data) {
              globalThis.emailCalls.push(data);
              if (globalThis.emailFailure) throw new Error("Simulated failure");
            }
            export async function sendQuoteEmail() {}
            export async function sendContactEmail() {}
            export async function sendCareerEmail() {}
          `,
          loader: "js",
        }));
      },
    }],
  });
  const { registerRoutes } = await import(pathToFileURL(output).href);
  const app = express();
  app.use(express.json());
  server = createServer(app);
  await registerRoutes(server, app);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${server.address().port}/api/landing-quote`;
  for (const fleetSize of ["1–2 trucks", "3–10 trucks", "11–25 trucks", "25+ trucks"]) {
    for (const fail of [false, true]) {
      globalThis.emailCalls = [];
      globalThis.emailFailure = fail;
      const response = await fetch(url, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Test Buyer", email: "test@example.com", phone: "3235550123",
          buyerType: "Owner-Operator", fleetSize, tireType: "Steer Tires",
          timeframe: "ASAP", tireSize: "11R22.5",
        }),
      });
      assert.equal(response.status, fail ? 500 : 201);
      assert.equal((await response.json()).success, !fail);
      assert.equal(globalThis.emailCalls.length, 1);
      console.log(`PASS ${fleetSize}: email attempts=${globalThis.emailCalls.length}, simulated failure=${fail}`);
    }
  }
  globalThis.emailCalls = [];
  const invalid = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fleetSize: "1–2 trucks" }),
  });
  assert.equal(invalid.status, 400);
  assert.equal(globalThis.emailCalls.length, 0);
  console.log("PASS invalid submission: no email");
} finally {
  if (server) await new Promise(resolve => server.close(resolve));
  await rm(dir, { recursive: true, force: true });
}
