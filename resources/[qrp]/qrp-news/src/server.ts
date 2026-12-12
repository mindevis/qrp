import { qrpNews, type NewsItem, type NewsSource } from "./module";

const fx = globalThis as typeof globalThis & {
  exports: (name: string, fn: (...args: unknown[]) => unknown) => void;
};

let enabled = qrpNews.enabled;
const sources: NewsSource[] = qrpNews.sources.map((source) => ({ ...source }));
const items: NewsItem[] = qrpNews.items.map((item) => ({ ...item }));

function cleanId(value: unknown) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, 64).replace(/[^\w.-]/g, "");
}

fx.exports("canDisable", () => true);
fx.exports("isEnabled", () => enabled);
fx.exports("setEnabled", (value: unknown) => {
  enabled = Boolean(value);
  return enabled;
});
fx.exports("getState", () => ({
  id: qrpNews.id,
  disableable: true,
  enabled,
  sources: sources.map((source) => ({ ...source })),
  items: items.map((item) => ({ ...item })),
}));
fx.exports("addItem", (title: unknown) => {
  if (typeof title !== "string") return null;
  const text = title.trim().slice(0, 180);
  if (!text) return null;
  const item = { id: `news-${Date.now().toString(36)}`, title: text };
  items.push(item);
  return item.id;
});
fx.exports("removeItem", (id: unknown) => {
  const key = cleanId(id);
  const index = items.findIndex((item) => item.id === key);
  if (index < 0) return false;
  items.splice(index, 1);
  return true;
});
fx.exports("addSource", (source: unknown) => {
  if (!source || typeof source !== "object") return false;
  const record = source as { id?: unknown; kind?: unknown; url?: unknown };
  const id = cleanId(record.id);
  if (!id || sources.some((item) => item.id === id)) return false;
  if (record.kind === "github-pages" && typeof record.url === "string" && record.url.startsWith("https://")) {
    sources.push({ id, kind: "github-pages", url: record.url.slice(0, 300) });
    return true;
  }
  if (record.kind === "list") {
    sources.push({ id, kind: "list" });
    return true;
  }
  return false;
});
fx.exports("removeSource", (id: unknown) => {
  const key = cleanId(id);
  const index = sources.findIndex((source) => source.id === key);
  if (index < 0) return false;
  sources.splice(index, 1);
  return true;
});
