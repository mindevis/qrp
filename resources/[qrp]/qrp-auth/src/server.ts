import { qrpAuth } from "./module";

declare function on(event: string, callback: (...args: unknown[]) => void): void;
declare function onNet(event: string, callback: (...args: unknown[]) => void): void;
declare function emitNet(event: string, player: number, payload?: unknown): void;
declare function DropPlayer(player: string, reason: string): void;

const fx = globalThis as typeof globalThis & {
  exports: Record<string, Record<string, ((...args: unknown[]) => unknown) | undefined> | undefined> &
    ((name: string, fn: (...args: unknown[]) => unknown) => void);
};

type Deferrals = {
  defer: () => void;
  handover: (data: unknown) => void;
  done: () => void;
};

function playerSource() {
  const value = (globalThis as { source?: number | string }).source;
  const player = Number(value);
  return Number.isInteger(player) && player > 0 ? player : 0;
}

async function askCore(method: string, ...args: unknown[]) {
  const fn = fx.exports["qrp-core"]?.[method];
  if (typeof fn !== "function") throw new Error("qrp-core is not ready");
  return fn(...args);
}

on("playerConnecting", (name: unknown, _reason: unknown, deferrals: unknown) => {
  const player = playerSource();
  const gate = deferrals as Deferrals;
  gate.defer();
  void (async () => {
    const [loading, login] = await Promise.all([
      askCore("getLoading").catch(() => ({ radio: { enabled: false }, news: { enabled: false } })),
      askCore("getLogin", player).catch(() => null),
    ]);
    const session = login && typeof login === "object" ? login : {
      name: typeof name === "string" ? name.slice(0, 64) : "",
      id: "",
      links: [],
      account: false,
      characters: [],
      ok: false,
    };
    const payload = loading && typeof loading === "object" ? loading as { radio?: unknown; news?: unknown } : {};
    gate.handover({
      radio: payload.radio ?? { enabled: false },
      news: payload.news ?? { enabled: false },
      login: session,
    });
    gate.done();
  })();
});

onNet("qrp-auth:login", () => {
  const player = playerSource();
  void askCore("saveLogin", player)
    .then((login) => emitNet("qrp-auth:loginResult", player, login))
    .catch(() => emitNet("qrp-auth:loginResult", player, { ok: false }));
});

onNet("qrp-auth:leave", () => {
  const player = playerSource();
  if (player) DropPlayer(String(player), "Вы вышли из qRP");
});

fx.exports("canDisable", () => false);
fx.exports("isEnabled", () => true);
fx.exports("setEnabled", () => false);
fx.exports("getState", () => ({
  id: qrpAuth.id,
  disableable: qrpAuth.disableable,
  enabled: true,
  modules: {
    loading: { ...qrpAuth.modules.loading },
    auth: { ...qrpAuth.modules.auth },
  },
}));
