import { sql } from "drizzle-orm";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

export type Database = {
  orm: NodePgDatabase;
  query: (text: string, values: unknown[]) => Promise<Record<string, unknown>[]>;
  ping: () => Promise<boolean>;
  close: () => Promise<void>;
};

export async function openDatabase(connectionString: string): Promise<Database> {
  const pool = new Pool({ connectionString, max: 10 });
  const orm = drizzle(pool);
  await orm.execute(sql`select 1`);
  return {
    orm,
    async query(text, values) {
      const result = await pool.query(text, values);
      return result.rows as Record<string, unknown>[];
    },
    async ping() {
      const result = await orm.execute(sql`select 1 as ok`);
      return result.rows.length > 0;
    },
    async close() {
      await pool.end();
    },
  };
}
