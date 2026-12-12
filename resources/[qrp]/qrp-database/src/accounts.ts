import { eq } from "drizzle-orm";
import { z } from "zod";
import type { Database } from "./db";
import { accounts, characters } from "./tables";

const licenseKey = z.string().regex(/^[A-Za-z0-9]{16,80}$/);
const accountName = z.string().trim().min(1).max(64);
const fivemKey = z.string().regex(/^\d{0,20}$/);

const characterRow = z.object({
  name: z.string().max(40),
  surname: z.string().max(40),
  level: z.number().int().min(0).max(999),
  cash: z.number().int().min(0).max(2_000_000_000),
  bank: z.number().int().min(0).max(2_000_000_000),
});

export type AccountRecord = { found: true; name: string; fivemId: string } | { found: false };
export type CharacterRecord = z.infer<typeof characterRow>;

export async function ensureAccountTables(database: Database) {
  await database.query(
    `create table if not exists accounts (
      license text primary key,
      name text not null,
      fivem_id text,
      created_at timestamptz not null default now()
    )`,
    [],
  );
  await database.query(
    `create table if not exists characters (
      id integer generated always as identity primary key,
      license text not null references accounts (license),
      name text not null,
      surname text not null,
      level integer not null default 1,
      cash integer not null default 0,
      bank integer not null default 0
    )`,
    [],
  );
  await database.query("create index if not exists characters_license_idx on characters (license)", []);
}

export async function findAccount(database: Database, license: unknown): Promise<AccountRecord> {
  const key = licenseKey.safeParse(license);
  if (!key.success) return { found: false };
  const rows = await database.orm.select().from(accounts).where(eq(accounts.license, key.data)).limit(1);
  const row = rows[0];
  if (!row) return { found: false };
  return { found: true, name: row.name, fivemId: row.fivemId ?? "" };
}

export async function saveAccount(
  database: Database,
  input: { license: string; name: string; fivemId: string },
): Promise<AccountRecord> {
  const existing = await findAccount(database, input.license);
  if (existing.found) return existing;
  const license = licenseKey.parse(input.license);
  const name = accountName.parse(input.name);
  const fivemId = fivemKey.parse(input.fivemId);
  await database.orm.insert(accounts).values({ license, name, fivemId: fivemId || null });
  return { found: true, name, fivemId };
}

export async function listCharacters(database: Database, license: unknown): Promise<CharacterRecord[]> {
  const key = licenseKey.safeParse(license);
  if (!key.success) return [];
  const rows = await database.orm
    .select({
      name: characters.name,
      surname: characters.surname,
      level: characters.level,
      cash: characters.cash,
      bank: characters.bank,
    })
    .from(characters)
    .where(eq(characters.license, key.data));
  return rows.flatMap((row) => {
    const parsed = characterRow.safeParse(row);
    return parsed.success ? [parsed.data] : [];
  });
}
