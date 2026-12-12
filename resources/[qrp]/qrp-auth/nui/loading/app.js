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
        enabled: true,
        sources: [
          {
            id: "github-pages",
            kind: "github-pages",
            url: "https://mindevis.github.io/qrp/"
          }
        ],
        items: []
      };
    }
  });

  // resources/[qrp]/qrp-radio/src/module.ts
  var qrpRadio;
  var init_module2 = __esm({
    "resources/[qrp]/qrp-radio/src/module.ts"() {
      "use strict";
      qrpRadio = {
        id: "qrp-radio",
        disableable: true,
        enabled: true,
        station: "qRP FM",
        volume: 0.45,
        tracks: [
          {
            id: "sunflower",
            title: "Post Malone \u2014 Sunflower (Spider-Man: Into The Spider-Verse)",
            file: "assets/qrp-fm.mp3"
          }
        ]
      };
    }
  });

  // resources/[qrp]/qrp-auth/src/loading/screen.ts
  var require_screen = __commonJS({
    "resources/[qrp]/qrp-auth/src/loading/screen.ts"() {
      init_module();
      init_module2();
      var locales = {
        ru: {
          detail: "\u041F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0432\u0445\u043E\u0434\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u043D\u044F\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438.",
          files: "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E \u0444\u0430\u0439\u043B\u043E\u0432",
          world: "\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043C\u0438\u0440\u0430",
          of: "\u0438\u0437",
          onAir: "\u0412 \u044D\u0444\u0438\u0440\u0435",
          offAir: "\u041D\u0435 \u0432 \u044D\u0444\u0438\u0440\u0435",
          play: "\u0418\u0433\u0440\u0430\u0442\u044C",
          pause: "\u041F\u0430\u0443\u0437\u0430",
          prev: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",
          next: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0442\u0440\u0435\u043A",
          player: "\u041F\u043B\u0435\u0435\u0440",
          progress: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430",
          language: "\u042F\u0437\u044B\u043A",
          hintLabel: "\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430",
          news: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438",
          hideNews: "\u0421\u043A\u0440\u044B\u0442\u044C \u043D\u043E\u0432\u043E\u0441\u0442\u0438",
          showNews: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u043E\u0432\u043E\u0441\u0442\u0438",
          newsLoading: "\u0427\u0438\u0442\u0430\u0435\u043C \u0436\u0443\u0440\u043D\u0430\u043B\u2026",
          newsEmpty: "\u0416\u0443\u0440\u043D\u0430\u043B \u043D\u0430 GitHub Pages \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
          enterBefore: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435",
          enterKey: "Enter",
          enterAfter: "\u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
          hints: [
            ["F1", "\u0412\u0441\u0451 \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0439", "\u041C\u0435\u043D\u044E \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430, \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C \u2014 \u0432 \u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435."],
            ["TAB", "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F", "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 TAB \u0432 \u0438\u0433\u0440\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0440\u0430\u0437\u0443 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C."],
            ["T", "\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440", "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 T \u0432 \u0438\u0433\u0440\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0442."]
          ],
          stages: ["\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435", "\u0424\u0430\u0439\u043B\u044B", "\u041C\u0438\u0440", "\u0412\u0445\u043E\u0434"],
          status: ["\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443", "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0444\u0430\u0439\u043B\u043E\u0432", "\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043C\u0438\u0440\u0430", "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0432\u0445\u043E\u0434\u0430"]
        },
        en: {
          detail: "The first time you join, loading can take longer.",
          files: "Files loaded",
          world: "Preparing the world",
          of: "of",
          onAir: "On air",
          offAir: "Off air",
          play: "Play",
          pause: "Pause",
          prev: "Previous track",
          next: "Next track",
          player: "Player",
          progress: "Loading",
          language: "Language",
          hintLabel: "Hint",
          news: "News",
          hideNews: "Hide news",
          showNews: "Show news",
          newsLoading: "Reading the journal\u2026",
          newsEmpty: "The GitHub Pages journal is unavailable.",
          enterBefore: "Press",
          enterKey: "Enter",
          enterAfter: "to continue",
          hints: [
            ["F1", "Everything at hand", "Character menu, settings, and inventory are in one place."],
            ["TAB", "Quick access", "Press TAB in game to open the inventory right away."],
            ["T", "Start a conversation", "Press T in game to open the chat."]
          ],
          stages: ["Connection", "Files", "World", "Sign in"],
          status: ["Connecting to the server", "Downloading files", "Preparing the world", "Waiting for sign in"]
        }
      };
      function node(selector, kind) {
        const found = document.querySelector(selector);
        if (!(found instanceof kind)) throw new Error(selector);
        return found;
      }
      var preview = location.protocol === "http:" || location.protocol === "https:";
      var handover = window.nuiHandoverData ?? {};
      var radioState = {
        enabled: handover.radio?.enabled ?? qrpRadio.enabled,
        station: handover.radio?.station ?? qrpRadio.station,
        volume: handover.radio?.volume ?? qrpRadio.volume,
        tracks: handover.radio?.tracks ?? qrpRadio.tracks
      };
      var newsState = {
        enabled: handover.news?.enabled ?? qrpNews.enabled,
        sources: handover.news?.sources ?? qrpNews.sources,
        items: handover.news?.items ?? qrpNews.items
      };
      var screen = node(".qrp-load", HTMLElement);
      screen.dataset.radio = radioState.enabled ? "on" : "off";
      screen.dataset.news = newsState.enabled ? "on" : "off";
      node("#qrp-logo", HTMLImageElement).src = preview ? "/qrp/qrp-core/nui/assets/qrp-logo.svg" : "./assets/qrp-logo.svg";
      var NEWS_KEY = "qrp-auth-news";
      var readNewsOpen = () => {
        try {
          return localStorage.getItem(NEWS_KEY) !== "hidden";
        } catch {
          return true;
        }
      };
      var writeNewsOpen = (open) => {
        try {
          localStorage.setItem(NEWS_KEY, open ? "shown" : "hidden");
        } catch {
        }
      };
      var status = node("#load-status", HTMLElement);
      var detail = node("#load-detail", HTMLElement);
      var progressLabel = node("#load-progress-label", HTMLElement);
      var percent = node("#load-percent", HTMLElement);
      var fill = node("#load-fill", HTMLElement);
      var track = node('[role="progressbar"]', HTMLElement);
      var filesLabel = node("#load-files-label", HTMLElement);
      var files = node("#load-files", HTMLElement);
      var ofLabel = node("#load-of", HTMLElement);
      var total = node("#load-total", HTMLElement);
      var world = node("#load-world", HTMLElement);
      var stages = [...document.querySelectorAll(".qrp-load__stages li")];
      var hint = node(".hint", HTMLElement);
      var hintKey = node("#hint-key", HTMLElement);
      var hintTitle = node("#hint-title", HTMLElement);
      var hintText = node("#hint-text", HTMLElement);
      var dots = [...document.querySelectorAll(".hint-dots i")];
      var langGroup = node(".qrp-lang", HTMLElement);
      var langRu = node("#lang-ru", HTMLButtonElement);
      var langEn = node("#lang-en", HTMLButtonElement);
      var newsPanel = node("#load-news-panel", HTMLElement);
      var newsHide = node("#load-news-hide", HTMLButtonElement);
      var newsTitle = node("#load-news-title", HTMLElement);
      var newsList = node("#load-news", HTMLElement);
      var scene = node("#load-scene", HTMLImageElement);
      var offer = node("#load-offer", HTMLElement);
      var offerBefore = node("#offer-before", HTMLElement);
      var offerKey = node("#offer-key", HTMLElement);
      var offerAfter = node("#offer-after", HTMLElement);
      var fileTotal = 842;
      var value = 0;
      var hintIndex = 0;
      var locale = "ru";
      var newsOpen = readNewsOpen();
      var journalTitles = [];
      var journalState = "loading";
      newsPanel.classList.toggle("is-hidden", !newsOpen);
      var stageIndex = () => value >= 100 ? 4 : value >= 80 ? 3 : value >= 55 ? 2 : value >= 22 ? 1 : 0;
      var newsRows = () => {
        const manual = newsState.items.map((item) => item.title).filter(Boolean);
        if (journalState === "ready") return [...manual, ...journalTitles];
        if (manual.length) return manual;
        const text = locales[locale];
        return [journalState === "loading" ? text.newsLoading : text.newsEmpty];
      };
      var paint = () => {
        const text = locales[locale];
        const shown = Math.round(value);
        const step = stageIndex();
        percent.textContent = `${shown}%`;
        fill.style.width = `${shown}%`;
        track.setAttribute("aria-valuenow", String(shown));
        track.setAttribute("aria-label", text.progress);
        status.textContent = text.status[Math.min(step, text.status.length - 1)] ?? "";
        detail.textContent = text.detail;
        progressLabel.textContent = text.progress;
        filesLabel.textContent = text.files;
        ofLabel.textContent = text.of;
        world.textContent = text.world;
        world.hidden = step < 2;
        stages.forEach((item, index) => {
          item.textContent = text.stages[index] ?? "";
          item.classList.toggle("is-done", index < step);
          item.classList.toggle("is-current", index === step || step === 4 && index === 3);
        });
        files.textContent = String(step <= 1 ? Math.round(Math.min(value, 55) / 55 * fileTotal) : fileTotal);
        const [key, title, body] = text.hints[hintIndex] ?? ["", "", ""];
        hintKey.textContent = key;
        hintTitle.textContent = title;
        hintText.textContent = body;
        dots.forEach((dot, index) => dot.classList.toggle("active", index === hintIndex));
        hint.setAttribute("aria-label", text.hintLabel);
        newsTitle.textContent = text.news;
        newsHide.setAttribute("aria-label", newsOpen ? text.hideNews : text.showNews);
        newsHide.setAttribute("aria-pressed", String(!newsOpen));
        newsList.replaceChildren(...newsRows().map((item) => {
          const row = document.createElement("li");
          row.textContent = item;
          return row;
        }));
        langGroup.setAttribute("aria-label", text.language);
        langGroup.dataset.locale = locale;
        const ready = value >= 100;
        langGroup.inert = ready;
        langGroup.setAttribute("aria-hidden", String(ready));
        screen.classList.toggle("is-ready", ready);
        offer.setAttribute("aria-hidden", String(!ready));
        offerBefore.textContent = text.enterBefore;
        offerKey.textContent = text.enterKey;
        offerAfter.textContent = text.enterAfter;
        langRu.setAttribute("aria-pressed", String(locale === "ru"));
        langEn.setAttribute("aria-pressed", String(locale === "en"));
        document.documentElement.lang = locale;
      };
      total.textContent = String(fileTotal);
      window.setInterval(() => {
        if (value >= 100) return;
        value = Math.min(100, value + 0.45);
        paint();
      }, 50);
      window.setInterval(() => {
        if (value >= 100) return;
        hintIndex = (hintIndex + 1) % locales[locale].hints.length;
        paint();
      }, 4200);
      var targetX = 0;
      var targetY = 0;
      var currentX = 0;
      var currentY = 0;
      var onPointer = (event) => {
        const rect = screen.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width - 0.5) * -46;
        targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -28;
      };
      screen.addEventListener("pointermove", onPointer);
      screen.addEventListener("pointerleave", () => {
        targetX = 0;
        targetY = 0;
      });
      var sceneFrame = () => {
        currentX += (targetX - currentX) * 0.07;
        currentY += (targetY - currentY) * 0.07;
        const drift = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Math.sin(performance.now() / 4200) * 6;
        scene.style.transform = `translate3d(${currentX + drift}px, ${currentY}px, 0)`;
        requestAnimationFrame(sceneFrame);
      };
      requestAnimationFrame(sceneFrame);
      if (newsState.enabled) {
        const pages = newsState.sources.find((source) => source.kind === "github-pages");
        const loadJournal = async () => {
          if (!pages) {
            journalState = newsState.items.length ? "ready" : "empty";
            journalTitles = [];
            paint();
            return;
          }
          const url = preview ? "/journal/" : pages.url;
          try {
            const response = await fetch(url, { cache: "no-store" });
            if (!response.ok) throw new Error(String(response.status));
            const html = await response.text();
            const parsed = new DOMParser().parseFromString(html, "text/html");
            const titles = [...parsed.querySelectorAll("a[href]")].flatMap((link) => {
              const href = link.getAttribute("href") || "";
              if (!/posts\//.test(href)) return [];
              const title = (link.textContent ?? "").replace(/\s+/g, " ").trim();
              return title ? [title] : [];
            });
            journalTitles = [...new Set(titles)].slice(0, 8);
            journalState = "ready";
          } catch {
            journalTitles = [];
            journalState = "empty";
          }
          paint();
        };
        void loadJournal();
      }
      if (radioState.enabled && radioState.tracks.length) {
        const radio = node("#load-radio", HTMLElement);
        const radioLive = node("#radio-live", HTMLElement);
        const trackTitle = node("#track-title", HTMLElement);
        const trackNow = node("#track-now", HTMLElement);
        const trackDur = node("#track-dur", HTMLElement);
        const trackFill = node("#track-fill", HTMLElement);
        const toggleBtn = node("#track-toggle", HTMLButtonElement);
        const trackPrev = node("#track-prev", HTMLButtonElement);
        const trackNext = node("#track-next", HTMLButtonElement);
        const transport = node(".qrp-player__transport", HTMLElement);
        const radioName = node("#radio-name", HTMLElement);
        radioName.textContent = radioState.station || "qRP FM";
        radio.setAttribute("aria-label", radioState.station || "qRP FM");
        const tracks = radioState.tracks.map((item) => ({
          title: item.title,
          src: preview ? `/qrp/qrp-radio/${item.file}` : `./assets/${item.file.split("/").pop() ?? item.file}`
        }));
        let trackIndex = 0;
        let soundOn = false;
        const music = new Audio(tracks[0]?.src ?? "");
        music.loop = tracks.length === 1;
        music.volume = Number(radioState.volume) || 0.45;
        const clock = (seconds) => {
          if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
          const whole = Math.floor(seconds);
          return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
        };
        const paintTrack = () => {
          const duration = music.duration;
          const current = music.currentTime || 0;
          trackNow.textContent = clock(current);
          trackDur.textContent = clock(duration);
          const ratio = Number.isFinite(duration) && duration > 0 ? Math.min(1, current / duration) : 0;
          trackFill.style.width = `${ratio * 100}%`;
        };
        music.addEventListener("timeupdate", paintTrack);
        music.addEventListener("loadedmetadata", paintTrack);
        const paintRadio = () => {
          const text = locales[locale];
          transport.setAttribute("aria-label", text.player);
          trackPrev.setAttribute("aria-label", text.prev);
          trackNext.setAttribute("aria-label", text.next);
          toggleBtn.setAttribute("aria-label", soundOn ? text.pause : text.play);
          trackTitle.textContent = tracks[trackIndex]?.title ?? "";
          radio.classList.toggle("is-off", !soundOn);
          radioLive.textContent = soundOn ? text.onAir : text.offAir;
        };
        const paintScreen = paint;
        paint = () => {
          paintScreen();
          paintRadio();
        };
        const setMusic = async (on) => {
          if (on) {
            try {
              await music.play();
              soundOn = true;
            } catch {
              soundOn = false;
            }
          } else {
            music.pause();
            soundOn = false;
          }
          paint();
        };
        const showTrack = (index) => {
          trackIndex = (index + tracks.length) % tracks.length;
          const next = tracks[trackIndex];
          if (!next) return;
          if (!music.src.endsWith(next.src)) music.src = next.src;
          else music.currentTime = 0;
          void setMusic(true);
        };
        toggleBtn.addEventListener("click", () => {
          void setMusic(music.paused);
        });
        trackPrev.addEventListener("click", () => showTrack(trackIndex - 1));
        trackNext.addEventListener("click", () => showTrack(trackIndex + 1));
        void setMusic(true);
        window.addEventListener("pagehide", () => music.pause());
      }
      newsHide.addEventListener("click", () => {
        newsOpen = !newsOpen;
        writeNewsOpen(newsOpen);
        newsPanel.classList.toggle("is-hidden", !newsOpen);
        paint();
      });
      langRu.addEventListener("click", () => {
        locale = "ru";
        paint();
      });
      langEn.addEventListener("click", () => {
        locale = "en";
        paint();
      });
      paint();
    }
  });
  require_screen();
})();
