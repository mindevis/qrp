import { readIdentity, type LoginLink } from "./identity";

declare function GetResourceState(resource: string): string;

type ExportFn = (...args: unknown[]) => unknown;

const fx = globalThis as typeof globalThis & {
  exports: Record<string, Record<string, ExportFn | undefined> | undefined>;
};

export type LoginCharacter = {
  name: string;
  surname: string;
  level: number;
  cash: number;
  bank: number;
};

export type LoginView = {
  name: string;
  id: string;
  links: LoginLink[];
  account: boolean;
  characters: LoginCharacter[];
  ok: boolean;
};

const characterRow = (value: unknown): LoginCharacter | null => {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.name !== "string" || typeof row.surname !== "string") return null;
  if (typeof row.level !== "number" || typeof row.cash !== "number" || typeof row.bank !== "number") return null;
  return {
    name: row.name.slice(0, 40),
    surname: row.surname.slice(0, 40),
    level: row.level,
    cash: row.cash,
    bank: row.bank,
  };
};

function resourceState(resource: string) {
  if (GetResourceState(resource) !== "started") return { enabled: false };
  try {
    const read = fx.exports[resource]?.getState;
    const value = typeof read === "function" ? read() : null;
    if (!value || typeof value !== "object") return { enabled: false };
    return value;
  } catch {
    return { enabled: false };
  }
}

async function callDatabase(method: string, ...args: unknown[]) {
  if (GetResourceState("qrp-database") !== "started") return null;
  const fn = fx.exports["qrp-database"]?.[method];
  if (typeof fn !== "function") return null;
  return fn(...args);
}

function blank(player: number, ok: boolean): LoginView {
  const identity = readIdentity(player);
  return {
    name: identity?.name ?? "",
    id: identity?.fivemId ?? "",
    links: identity?.links ?? [],
    account: false,
    characters: [],
    ok,
  };
}

async function charactersOf(license: string) {
  const rows = await callDatabase("listCharacters", license);
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    const character = characterRow(row);
    return character ? [character] : [];
  });
}

export function loadingPayload() {
  return {
    radio: resourceState("qrp-radio"),
    news: resourceState("qrp-news"),
  };
}

export async function loginPayload(player: number, save: boolean): Promise<LoginView> {
  const identity = readIdentity(player);
  if (!identity) return blank(player, false);
  try {
    const found = await callDatabase("findAccount", identity.license);
    const exists = Boolean(found && typeof found === "object" && (found as { found?: unknown }).found === true);
    if (!exists && save) {
      const saved = await callDatabase("saveAccount", {
        license: identity.license,
        name: identity.name,
        fivemId: identity.fivemId,
      });
      if (!saved || typeof saved !== "object" || (saved as { found?: unknown }).found !== true) return blank(player, false);
    }
    const account = exists || save;
    return {
      name: identity.name,
      id: identity.fivemId,
      links: identity.links,
      account,
      characters: account ? await charactersOf(identity.license) : [],
      ok: account || !save,
    };
  } catch {
    return blank(player, false);
  }
}
