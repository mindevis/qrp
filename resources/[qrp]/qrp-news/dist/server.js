"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // resources/[qrp]/qrp-news/src/module.ts
  var qrpNews;
  var init_module = __esm({
    "resources/[qrp]/qrp-news/src/module.ts"() {
      "use strict";
      qrpNews = {
        id: "qrp-news",
        disableable: true,
        enabled: false,
        sources: [
          {
            id: "github-pages",
            kind: "github-pages",
            url: "https://mindevis.github.io/QRP/"
          }
        ],
        items: []
      };
    }
  });

  // resources/[qrp]/qrp-news/src/server.ts
  var require_server = __commonJS({
    "resources/[qrp]/qrp-news/src/server.ts"() {
      init_module();
      var fx = globalThis;
      var enabled = qrpNews.enabled;
      var sources = qrpNews.sources.map((source) => ({ ...source }));
      var items = qrpNews.items.map((item) => ({ ...item }));
      function cleanId(value) {
        if (typeof value !== "string") return "";
        return value.trim().slice(0, 64).replace(/[^\w.-]/g, "");
      }
      fx.exports("canDisable", () => true);
      fx.exports("isEnabled", () => enabled);
      fx.exports("setEnabled", (value) => {
        enabled = Boolean(value);
        return enabled;
      });
      fx.exports("getState", () => ({
        id: qrpNews.id,
        disableable: true,
        enabled,
        sources: sources.map((source) => ({ ...source })),
        items: items.map((item) => ({ ...item }))
      }));
      fx.exports("addItem", (title) => {
        if (typeof title !== "string") return null;
        const text = title.trim().slice(0, 180);
        if (!text) return null;
        const item = { id: `news-${Date.now().toString(36)}`, title: text };
        items.push(item);
        return item.id;
      });
      fx.exports("removeItem", (id) => {
        const key = cleanId(id);
        const index = items.findIndex((item) => item.id === key);
        if (index < 0) return false;
        items.splice(index, 1);
        return true;
      });
      fx.exports("addSource", (source) => {
        if (!source || typeof source !== "object") return false;
        const record = source;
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
      fx.exports("removeSource", (id) => {
        const key = cleanId(id);
        const index = sources.findIndex((source) => source.id === key);
        if (index < 0) return false;
        sources.splice(index, 1);
        return true;
      });
    }
  });
  require_server();
})();
