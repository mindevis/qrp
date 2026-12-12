import { qrpAuth } from "../../qrp-auth/src/module";
import { loadingPayload, loginPayload } from "./gateway";

declare function on(event: string, callback: (...args: unknown[]) => void): void;
declare function GetResourceState(resource: string): string;
declare function StartResource(resource: string): void;

const fx = globalThis as typeof globalThis & {
  exports: (name: string, fn: (...args: unknown[]) => unknown) => void;
};

if (typeof fx.exports === "function") {
  fx.exports("getLoading", () => loadingPayload());
  fx.exports("getLogin", (player: unknown) => loginPayload(Number(player), false));
  fx.exports("saveLogin", (player: unknown) => loginPayload(Number(player), true));
}

on("onResourceStop", (resourceName: unknown) => {
  if (resourceName !== qrpAuth.id || qrpAuth.disableable) return;
  setTimeout(() => {
    if (GetResourceState(qrpAuth.id) !== "started") StartResource(qrpAuth.id);
  }, 200);
});
