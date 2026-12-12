import { ensureAccountTables, findAccount, listCharacters, saveAccount } from "./accounts";
import { readDatabaseConfig, readQuery } from "./config";
import { openDatabase, type Database } from "./db";
import { qrpDatabase } from "./module";

declare function on(event: string, callback: (...args: unknown[]) => void): void;

const fx = globalThis as typeof globalThis & {
  exports: (name: string, fn: (...args: unknown[]) => unknown) => void;
};

let database: Database | null = null;
let connected = false;

function requireDatabase() {
  if (!database || !connected) throw new Error("qrp-database is not connected");
  return database;
}

async function start() {
  const inServer = typeof GetConvar === "function";
  try {
    const config = readDatabaseConfig();
    database = await openDatabase(config.connectionString);
    await ensureAccountTables(database);
    connected = await database.ping();
    console.log("[qrp-database] connected");
  } catch (error) {
    connected = false;
    const message = error instanceof Error ? error.message : "connection failed";
    console.error(`[qrp-database] ${message}`);
    if (!inServer) {
      (globalThis as { process?: { exit: (code: number) => void } }).process?.exit(1);
    }
    return;
  }

  if (!inServer) {
    await database.close();
    (globalThis as { process?: { exit: (code: number) => void } }).process?.exit(connected ? 0 : 1);
  }
}

declare function GetConvar(name: string, fallback: string): string;

if (typeof on === "function") {
  on("onResourceStop", (resourceName: unknown) => {
    if (resourceName !== qrpDatabase.id) return;
    connected = false;
    void database?.close();
    database = null;
  });
}

if (typeof fx.exports === "function") {
  fx.exports("canDisable", () => qrpDatabase.disableable);
  fx.exports("isEnabled", () => connected);
  fx.exports("setEnabled", () => false);
  fx.exports("getState", () => ({
    id: qrpDatabase.id,
    disableable: qrpDatabase.disableable,
    enabled: connected,
    driver: "postgresql",
    connected,
  }));
  fx.exports("query", async (text: unknown, values: unknown) => {
    const input = readQuery(text, values);
    return requireDatabase().query(input.text, input.values);
  });
  fx.exports("ping", async () => {
    if (!database) return false;
    connected = await database.ping();
    return connected;
  });
  fx.exports("findAccount", (license: unknown) => findAccount(requireDatabase(), license));
  fx.exports("saveAccount", (input: unknown) => {
    if (!input || typeof input !== "object") throw new Error("qrp-database: invalid account");
    const row = input as { license?: unknown; name?: unknown; fivemId?: unknown };
    return saveAccount(requireDatabase(), {
      license: String(row.license ?? ""),
      name: String(row.name ?? ""),
      fivemId: String(row.fivemId ?? ""),
    });
  });
  fx.exports("listCharacters", (license: unknown) => listCharacters(requireDatabase(), license));
}

void start();
