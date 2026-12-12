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

  // resources/[qrp]/qrp-core/src/identity.ts
  function tail(value) {
    if (!value) return "";
    const cut = value.indexOf(":");
    return (cut >= 0 ? value.slice(cut + 1) : value).trim();
  }
  function readIdentity(player) {
    if (!Number.isInteger(player) || player <= 0) return null;
    let license = "";
    let fivemId = "";
    const links = [];
    try {
      license = tail(GetPlayerIdentifierByType(player, "license")).replace(/[^A-Za-z0-9]/g, "").slice(0, 80);
      fivemId = tail(GetPlayerIdentifierByType(player, "fivem")).replace(/\D/g, "").slice(0, 20);
      if (GetPlayerIdentifierByType(player, "discord")) links.push("discord");
      if (GetPlayerIdentifierByType(player, "steam")) links.push("steam");
    } catch {
      return null;
    }
    if (!/^[A-Za-z0-9]{16,80}$/.test(license)) return null;
    const rawName = GetPlayerName(player) || "";
    const name = rawName.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 64) || "player";
    return { license, name, fivemId, links };
  }
  var init_identity = __esm({
    "resources/[qrp]/qrp-core/src/identity.ts"() {
      "use strict";
    }
  });

  // resources/[qrp]/qrp-core/src/gateway.ts
  function resourceState(resource) {
    if (GetResourceState(resource) !== "started") return { enabled: false };
    try {
      const read = fx.exports[resource]?.getState;
      const value = typeof read === "function" ? read() : null;
      if (!value || typeof value !== "object") return { enabled: false };
      return value;
    } catch {
      return { enabled: false };
    }
  }
  async function callDatabase(method, ...args) {
    if (GetResourceState("qrp-database") !== "started") return null;
    const fn = fx.exports["qrp-database"]?.[method];
    if (typeof fn !== "function") return null;
    return fn(...args);
  }
  function blank(player, ok) {
    const identity = readIdentity(player);
    return {
      name: identity?.name ?? "",
      id: identity?.fivemId ?? "",
      links: identity?.links ?? [],
      account: false,
      characters: [],
      ok
    };
  }
  async function charactersOf(license) {
    const rows = await callDatabase("listCharacters", license);
    if (!Array.isArray(rows)) return [];
    return rows.flatMap((row) => {
      const character = characterRow(row);
      return character ? [character] : [];
    });
  }
  function loadingPayload() {
    return {
      radio: resourceState("qrp-radio"),
      news: resourceState("qrp-news")
    };
  }
  async function loginPayload(player, save) {
    const identity = readIdentity(player);
    if (!identity) return blank(player, false);
    try {
      const found = await callDatabase("findAccount", identity.license);
      const exists = Boolean(found && typeof found === "object" && found.found === true);
      if (!exists && save) {
        const saved = await callDatabase("saveAccount", {
          license: identity.license,
          name: identity.name,
          fivemId: identity.fivemId
        });
        if (!saved || typeof saved !== "object" || saved.found !== true) return blank(player, false);
      }
      const account = exists || save;
      return {
        name: identity.name,
        id: identity.fivemId,
        links: identity.links,
        account,
        characters: account ? await charactersOf(identity.license) : [],
        ok: account || !save
      };
    } catch {
      return blank(player, false);
    }
  }
  var fx, characterRow;
  var init_gateway = __esm({
    "resources/[qrp]/qrp-core/src/gateway.ts"() {
      "use strict";
      init_identity();
      fx = globalThis;
      characterRow = (value) => {
        if (!value || typeof value !== "object") return null;
        const row = value;
        if (typeof row.name !== "string" || typeof row.surname !== "string") return null;
        if (typeof row.level !== "number" || typeof row.cash !== "number" || typeof row.bank !== "number") return null;
        return {
          name: row.name.slice(0, 40),
          surname: row.surname.slice(0, 40),
          level: row.level,
          cash: row.cash,
          bank: row.bank
        };
      };
    }
  });

  // resources/[qrp]/qrp-core/src/server.ts
  var require_server = __commonJS({
    "resources/[qrp]/qrp-core/src/server.ts"() {
      init_module3();
      init_gateway();
      var fx2 = globalThis;
      if (typeof fx2.exports === "function") {
        fx2.exports("getLoading", () => loadingPayload());
        fx2.exports("getLogin", (player) => loginPayload(Number(player), false));
        fx2.exports("saveLogin", (player) => loginPayload(Number(player), true));
      }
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
