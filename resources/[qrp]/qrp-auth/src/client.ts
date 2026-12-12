declare function RegisterNuiCallback(name: string, callback: (data: unknown, respond: (result: unknown) => void) => void): void;
declare function onNet(event: string, callback: (...args: unknown[]) => void): void;
declare function emitNet(event: string, ...args: unknown[]): void;
declare function ShutdownLoadingScreenNui(): void;

const waiting = new Map<string, (payload: unknown) => void>();

onNet("qrp-auth:loginResult", (payload: unknown) => {
  const done = waiting.get("login");
  waiting.delete("login");
  done?.(payload);
});

RegisterNuiCallback("login", (_data, respond) => {
  const timer = setTimeout(() => {
    waiting.delete("login");
    respond({ ok: false });
  }, 8000);
  waiting.set("login", (payload) => {
    clearTimeout(timer);
    respond(payload);
    if (payload && typeof payload === "object" && (payload as { ok?: unknown }).ok === true) ShutdownLoadingScreenNui();
  });
  emitNet("qrp-auth:login");
});

RegisterNuiCallback("leave", (_data, respond) => {
  emitNet("qrp-auth:leave");
  respond({ ok: true });
});
