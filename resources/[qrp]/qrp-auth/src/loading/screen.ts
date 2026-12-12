import { qrpNews, type NewsItem, type NewsSource } from "../../../qrp-news/src/module";
import { qrpRadio, type RadioTrack } from "../../../qrp-radio/src/module";

type LocaleId = "ru" | "en";
type Hint = readonly [string, string, string];

type Locale = {
  detail: string;
  files: string;
  world: string;
  of: string;
  onAir: string;
  offAir: string;
  play: string;
  pause: string;
  prev: string;
  next: string;
  player: string;
  progress: string;
  language: string;
  hintLabel: string;
  news: string;
  hideNews: string;
  showNews: string;
  newsLoading: string;
  newsEmpty: string;
  enterBefore: string;
  enterKey: string;
  enterAfter: string;
  hints: readonly Hint[];
  stages: readonly string[];
  status: readonly string[];
};

type Handover = {
  radio?: Partial<typeof qrpRadio>;
  news?: Partial<typeof qrpNews>;
};

declare global {
  interface Window {
    nuiHandoverData?: Handover;
  }
}

const locales: Record<LocaleId, Locale> = {
  ru: {
    detail: "При первом входе загрузка может занять больше времени.",
    files: "Загружено файлов",
    world: "Подготовка мира",
    of: "из",
    onAir: "В эфире",
    offAir: "Не в эфире",
    play: "Играть",
    pause: "Пауза",
    prev: "Предыдущий трек",
    next: "Следующий трек",
    player: "Плеер",
    progress: "Загрузка",
    language: "Язык",
    hintLabel: "Подсказка",
    news: "Новости",
    hideNews: "Скрыть новости",
    showNews: "Показать новости",
    newsLoading: "Читаем журнал…",
    newsEmpty: "Журнал на GitHub Pages сейчас недоступен.",
    enterBefore: "Нажмите",
    enterKey: "Enter",
    enterAfter: "чтобы продолжить",
    hints: [
      ["F1", "Всё под рукой", "Меню персонажа, настройки и инвентарь — в одном месте."],
      ["TAB", "Быстрый доступ", "Нажмите TAB в игре, чтобы сразу открыть инвентарь."],
      ["T", "Начните разговор", "Нажмите T в игре, чтобы открыть чат."],
    ],
    stages: ["Подключение", "Файлы", "Мир", "Вход"],
    status: ["Подключение к серверу", "Загрузка файлов", "Подготовка мира", "Ожидание входа"],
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
    newsLoading: "Reading the journal…",
    newsEmpty: "The GitHub Pages journal is unavailable.",
    enterBefore: "Press",
    enterKey: "Enter",
    enterAfter: "to continue",
    hints: [
      ["F1", "Everything at hand", "Character menu, settings, and inventory are in one place."],
      ["TAB", "Quick access", "Press TAB in game to open the inventory right away."],
      ["T", "Start a conversation", "Press T in game to open the chat."],
    ],
    stages: ["Connection", "Files", "World", "Sign in"],
    status: ["Connecting to the server", "Downloading files", "Preparing the world", "Waiting for sign in"],
  },
};

function node<T extends Element>(selector: string, kind: new () => T): T {
  const found = document.querySelector(selector);
  if (!(found instanceof kind)) throw new Error(selector);
  return found;
}

const preview = location.protocol === "http:" || location.protocol === "https:";
const handover = window.nuiHandoverData ?? {};
const radioState = {
  enabled: handover.radio?.enabled ?? qrpRadio.enabled,
  station: handover.radio?.station ?? qrpRadio.station,
  volume: handover.radio?.volume ?? qrpRadio.volume,
  tracks: handover.radio?.tracks ?? qrpRadio.tracks,
};
const newsState = {
  enabled: handover.news?.enabled ?? qrpNews.enabled,
  sources: handover.news?.sources ?? qrpNews.sources,
  items: handover.news?.items ?? qrpNews.items,
};

const screen = node(".qrp-load", HTMLElement);
screen.dataset.radio = radioState.enabled ? "on" : "off";
screen.dataset.news = newsState.enabled ? "on" : "off";
node("#qrp-logo", HTMLImageElement).src = preview
  ? "/qrp/qrp-core/nui/assets/qrp-logo.svg"
  : "./assets/qrp-logo.svg";

const NEWS_KEY = "qrp-auth-news";
const readNewsOpen = () => {
  try {
    return localStorage.getItem(NEWS_KEY) !== "hidden";
  } catch {
    return true;
  }
};
const writeNewsOpen = (open: boolean) => {
  try {
    localStorage.setItem(NEWS_KEY, open ? "shown" : "hidden");
  } catch {
    /* keep the current visit */
  }
};

const status = node("#load-status", HTMLElement);
const detail = node("#load-detail", HTMLElement);
const progressLabel = node("#load-progress-label", HTMLElement);
const percent = node("#load-percent", HTMLElement);
const fill = node("#load-fill", HTMLElement);
const track = node('[role="progressbar"]', HTMLElement);
const filesLabel = node("#load-files-label", HTMLElement);
const files = node("#load-files", HTMLElement);
const ofLabel = node("#load-of", HTMLElement);
const total = node("#load-total", HTMLElement);
const world = node("#load-world", HTMLElement);
const stages = [...document.querySelectorAll(".qrp-load__stages li")];
const hint = node(".hint", HTMLElement);
const hintKey = node("#hint-key", HTMLElement);
const hintTitle = node("#hint-title", HTMLElement);
const hintText = node("#hint-text", HTMLElement);
const dots = [...document.querySelectorAll(".hint-dots i")];
const langGroup = node(".qrp-lang", HTMLElement);
const langRu = node("#lang-ru", HTMLButtonElement);
const langEn = node("#lang-en", HTMLButtonElement);
const newsPanel = node("#load-news-panel", HTMLElement);
const newsHide = node("#load-news-hide", HTMLButtonElement);
const newsTitle = node("#load-news-title", HTMLElement);
const newsList = node("#load-news", HTMLElement);
const scene = node("#load-scene", HTMLImageElement);
const offer = node("#load-offer", HTMLElement);
const offerBefore = node("#offer-before", HTMLElement);
const offerKey = node("#offer-key", HTMLElement);
const offerAfter = node("#offer-after", HTMLElement);
const fileTotal = 842;
let value = 0;
let hintIndex = 0;
let locale: LocaleId = "ru";
let newsOpen = readNewsOpen();
let journalTitles: string[] = [];
let journalState: "loading" | "ready" | "empty" = "loading";
newsPanel.classList.toggle("is-hidden", !newsOpen);

const stageIndex = () => (value >= 100 ? 4 : value >= 80 ? 3 : value >= 55 ? 2 : value >= 22 ? 1 : 0);
const newsRows = () => {
  const manual = newsState.items.map((item: NewsItem) => item.title).filter(Boolean);
  if (journalState === "ready") return [...manual, ...journalTitles];
  if (manual.length) return manual;
  const text = locales[locale];
  return [journalState === "loading" ? text.newsLoading : text.newsEmpty];
};

let paint = () => {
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
    item.classList.toggle("is-current", index === step || (step === 4 && index === 3));
  });
  files.textContent = String(step <= 1 ? Math.round((Math.min(value, 55) / 55) * fileTotal) : fileTotal);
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

let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;
const onPointer = (event: PointerEvent) => {
  const rect = screen.getBoundingClientRect();
  targetX = ((event.clientX - rect.left) / rect.width - 0.5) * -46;
  targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -28;
};
screen.addEventListener("pointermove", onPointer);
screen.addEventListener("pointerleave", () => {
  targetX = 0;
  targetY = 0;
});
const sceneFrame = () => {
  currentX += (targetX - currentX) * 0.07;
  currentY += (targetY - currentY) * 0.07;
  const drift = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Math.sin(performance.now() / 4200) * 6;
  scene.style.transform = `translate3d(${currentX + drift}px, ${currentY}px, 0)`;
  requestAnimationFrame(sceneFrame);
};
requestAnimationFrame(sceneFrame);

if (newsState.enabled) {
  const pages = newsState.sources.find((source: NewsSource): source is Extract<NewsSource, { kind: "github-pages" }> => source.kind === "github-pages");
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
  const tracks = radioState.tracks.map((item: RadioTrack) => ({
    title: item.title,
    src: preview ? `/qrp/qrp-radio/${item.file}` : `./assets/${item.file.split("/").pop() ?? item.file}`,
  }));
  let trackIndex = 0;
  let soundOn = false;
  const music = new Audio(tracks[0]?.src ?? "");
  music.loop = tracks.length === 1;
  music.volume = Number(radioState.volume) || 0.45;
  const clock = (seconds: number) => {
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
  const setMusic = async (on: boolean) => {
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
  const showTrack = (index: number) => {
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
