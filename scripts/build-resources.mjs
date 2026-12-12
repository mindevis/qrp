import { cpSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const qrp = path.join(root, "resources", "[qrp]");

const bundles = [
  ["qrp-core/src/server.ts", "qrp-core/dist/server.js"],
  ["qrp-auth/src/server.ts", "qrp-auth/dist/server.js"],
  ["qrp-auth/src/client.ts", "qrp-auth/dist/client.js"],
  ["qrp-radio/src/server.ts", "qrp-radio/dist/server.js"],
  ["qrp-news/src/server.ts", "qrp-news/dist/server.js"],
  ["qrp-auth/src/loading/screen.ts", "qrp-auth/nui/loading/app.js"],
];

const nodeBundles = [
  ["qrp-database/src/server.ts", "qrp-database/dist/server.js"],
];

for (const [entry, outfile] of bundles) {
  const destination = path.join(qrp, outfile);
  mkdirSync(path.dirname(destination), { recursive: true });
  await esbuild.build({
    entryPoints: [path.join(qrp, entry)],
    outfile: destination,
    bundle: true,
    format: "iife",
    platform: "browser",
    target: "es2021",
    legalComments: "none",
  });
}

for (const [entry, outfile] of nodeBundles) {
  const destination = path.join(qrp, outfile);
  mkdirSync(path.dirname(destination), { recursive: true });
  await esbuild.build({
    entryPoints: [path.join(qrp, entry)],
    outfile: destination,
    bundle: true,
    format: "iife",
    platform: "node",
    target: "node22",
    external: ["pg-native"],
    legalComments: "none",
  });
}

const logoFrom = path.join(qrp, "qrp-core", "nui", "assets", "qrp-logo.svg");
const logoTo = path.join(qrp, "qrp-auth", "nui", "loading", "assets", "qrp-logo.svg");
mkdirSync(path.dirname(logoTo), { recursive: true });
cpSync(logoFrom, logoTo);

const trackFrom = path.join(qrp, "qrp-radio", "assets", "qrp-fm.mp3");
const trackTo = path.join(qrp, "qrp-auth", "nui", "loading", "assets", "qrp-fm.mp3");
if (existsSync(trackFrom)) cpSync(trackFrom, trackTo);
