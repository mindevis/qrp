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

  // resources/[qrp]/qrp-core/src/server.ts
  var require_server = __commonJS({
    "resources/[qrp]/qrp-core/src/server.ts"() {
      init_module2();
      on("onResourceStop", (resourceName) => {
        if (resourceName !== qrpAuth.id || qrpAuth.disableable) return;
        setTimeout(() => {
          if (GetResourceState(qrpAuth.id) !== "started") StartResource(qrpAuth.id);
        }, 200);
      });
    }
  });
  require_server();
})();
