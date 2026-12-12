import { qrpRadio } from "./module";

const fx = globalThis as typeof globalThis & {
  exports: (name: string, fn: (...args: unknown[]) => unknown) => void;
};

let enabled = qrpRadio.enabled;

fx.exports("canDisable", () => qrpRadio.disableable);
fx.exports("isEnabled", () => enabled);
fx.exports("setEnabled", (value: unknown) => {
  enabled = Boolean(value);
  return enabled;
});
fx.exports("getState", () => ({
  id: qrpRadio.id,
  disableable: qrpRadio.disableable,
  enabled,
  station: qrpRadio.station,
  volume: qrpRadio.volume,
  tracks: qrpRadio.tracks.map((track) => ({ ...track })),
}));
