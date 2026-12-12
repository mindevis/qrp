"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // resources/[qrp]/qrp-auth/src/loading/module.ts
  var qrpAuthLoading;
  var init_module = __esm({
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
  var init_module2 = __esm({
    "resources/[qrp]/qrp-auth/src/module.ts"() {
      "use strict";
      init_module();
      qrpAuth = {
        id: "qrp-auth",
        disableable: false,
        enabled: true,
        modules: {
          loading: qrpAuthLoading
        }
      };
    }
  });

  // resources/[qrp]/qrp-auth/src/server.ts
  var require_server = __commonJS({
    "resources/[qrp]/qrp-auth/src/server.ts"() {
      init_module2();
      var fx = globalThis;
      function readState(resource) {
        if (GetResourceState(resource) !== "started") return { enabled: false };
        try {
          return fx.exports[resource].getState?.() ?? { enabled: false };
        } catch {
          return { enabled: false };
        }
      }
      on("playerConnecting", (_name, _reason, deferrals) => {
        const gate = deferrals;
        gate.defer();
        gate.handover({
          radio: readState("qrp-radio"),
          news: readState("qrp-news")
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
          loading: { ...qrpAuth.modules.loading }
        }
      }));
    }
  });
  require_server();
})();
