import { z } from "zod";

const connectionString = z
  .string()
  .trim()
  .regex(/^postgres(ql)?:\/\/\S+$/i, "qrp_database_url must be a postgres URL");

export const databaseConfig = z.object({
  connectionString,
});

export type DatabaseConfig = z.infer<typeof databaseConfig>;

const scalar = z.union([z.string().max(4000), z.number().finite(), z.boolean(), z.null()]);

export const queryInput = z.object({
  text: z.string().trim().min(1).max(8000),
  values: z.array(scalar).max(64).default([]),
});

export type QueryInput = z.infer<typeof queryInput>;

declare function GetConvar(name: string, fallback: string): string;

function readUrl() {
  const fromConvar = typeof GetConvar === "function" ? GetConvar("qrp_database_url", "") : "";
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  return (fromConvar || env?.QRP_DATABASE_URL || "").trim();
}

export function readDatabaseConfig(): DatabaseConfig {
  const parsed = databaseConfig.safeParse({ connectionString: readUrl() });
  if (!parsed.success) {
    throw new Error("qrp-database: set qrp_database_url to a postgresql:// URL");
  }
  return parsed.data;
}

export function readQuery(text: unknown, values: unknown): QueryInput {
  const parsed = queryInput.safeParse({ text, values: values ?? [] });
  if (!parsed.success) throw new Error("qrp-database: invalid query");
  return parsed.data;
}
