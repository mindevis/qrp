export type RadioTrack = {
  id: string;
  title: string;
  file: string;
};

export const qrpRadio = {
  id: "qrp-radio",
  disableable: true,
  enabled: false,
  station: "qRP FM",
  volume: 0.45,
  tracks: [
    {
      id: "sunflower",
      title: "Post Malone — Sunflower (Spider-Man: Into The Spider-Verse)",
      file: "assets/qrp-fm.mp3",
    },
  ] as RadioTrack[],
};
