export type NewsSource =
  | { id: string; kind: "github-pages"; url: string }
  | { id: string; kind: "list" };

export type NewsItem = {
  id: string;
  title: string;
};

export const qrpNews = {
  id: "qrp-news",
  disableable: true,
  enabled: false,
  sources: [
    {
      id: "github-pages",
      kind: "github-pages" as const,
      url: "https://mindevis.github.io/QRP/",
    },
  ],
  items: [] as NewsItem[],
};
