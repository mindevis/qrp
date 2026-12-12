import { qrpAuth } from "./module";

declare function on(event: string, callback: (...args: unknown[]) => void): void;
declare function GetResourceState(resource: string): string;

const fx = globalThis as typeof globalThis & {
  exports: Record<string, { getState?: () => unknown }> & ((name: string, fn: (...args: unknown[]) => unknown) => void);
};

type Deferrals = {
  defer: () => void;
  handover: (data: unknown) => void;
  done: () => void;
};

function readState(resource: string) {
  if (GetResourceState(resource) !== "started") return { enabled: false };
  try {
    return fx.exports[resource].getState?.() ?? { enabled: false };
  } catch {
    return { enabled: false };
  }
}

on("playerConnecting", (_name: unknown, _reason: unknown, deferrals: unknown) => {
  const gate = deferrals as Deferrals;
  gate.defer();
  gate.handover({
    radio: readState("qrp-radio"),
    news: readState("qrp-news"),
  });
  gate.done();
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
  },
}));
