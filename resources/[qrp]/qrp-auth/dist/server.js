"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // resources/[qrp]/qrp-auth/src/auth/module.ts
  var qrpAuthSession;
  var init_module = __esm({
    "resources/[qrp]/qrp-auth/src/auth/module.ts"() {
      "use strict";
      qrpAuthSession = {
        id: "auth",
        disableable: false,
        enabled: true
      };
    }
  });

  // resources/[qrp]/qrp-auth/src/loading/module.ts
  var qrpAuthLoading;
  var init_module2 = __esm({
    "resources/[qrp]/qrp-auth/src/loading/module.ts"() {
      "use strict";
      qrpAuthLoading = {
        id: "loading",
        disableable: false,
        enabled: true
      };
    }
  });

  // resources/[qrp]/qrp-auth/src/module.ts
  var qrpAuth;
  var init_module3 = __esm({
    "resources/[qrp]/qrp-auth/src/module.ts"() {
      "use strict";
      init_module();
      init_module2();
      qrpAuth = {
        id: "qrp-auth",
        disableable: false,
        enabled: true,
        modules: {
          loading: qrpAuthLoading,
          auth: qrpAuthSession
        }
      };
    }
  });

  // resources/[qrp]/qrp-auth/src/server.ts
  var require_server = __commonJS({
    "resources/[qrp]/qrp-auth/src/server.ts"() {
      init_module3();
      var fx = globalThis;
      function playerSource() {
        const value = globalThis.source;
        const player = Number(value);
        return Number.isInteger(player) && player > 0 ? player : 0;
      }
      async function askCore(method, ...args) {
        const fn = fx.exports["qrp-core"]?.[method];
        if (typeof fn !== "function") throw new Error("qrp-core is not ready");
        return fn(...args);
      }
      on("playerConnecting", (name, _reason, deferrals) => {
        const player = playerSource();
        const gate = deferrals;
        gate.defer();
        void (async () => {
          const [loading, login] = await Promise.all([
            askCore("getLoading").catch(() => ({ radio: { enabled: false }, news: { enabled: false } })),
            askCore("getLogin", player).catch(() => null)
          ]);
          const session = login && typeof login === "object" ? login : {
            name: typeof name === "string" ? name.slice(0, 64) : "",
            id: "",
            links: [],
            account: false,
            characters: [],
            ok: false
          };
          const payload = loading && typeof loading === "object" ? loading : {};
          gate.handover({
            radio: payload.radio ?? { enabled: false },
            news: payload.news ?? { enabled: false },
            login: session
          });
          gate.done();
        })();
      });
      onNet("qrp-auth:login", () => {
        const player = playerSource();
        void askCore("saveLogin", player).then((login) => emitNet("qrp-auth:loginResult", player, login)).catch(() => emitNet("qrp-auth:loginResult", player, { ok: false }));
      });
      onNet("qrp-auth:leave", () => {
        const player = playerSource();
        if (player) DropPlayer(String(player), "\u0412\u044B \u0432\u044B\u0448\u043B\u0438 \u0438\u0437 qRP");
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
          auth: { ...qrpAuth.modules.auth }
        }
      }));
    }
  });
  require_server();
})();
