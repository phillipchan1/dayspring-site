// ============================================================
// Screenshots and demos for the Day One pages (/vs/day-one, /import/day-one).
// Files live in public/screenshots/compare/. Captures are 1600×1000 .webp
// (16:10) with their own backdrop and window, so they're framed plainly.
// Demos are 1280×720 silent .mp4 with burned-in captions.
//
// A slot with `ready: false` renders nothing, so the page stands on its text
// until the capture exists. To add one: drop the .webp in and flip `ready`.
//
// Rules from the brief: real UI only, demo data only. Day One UI is captured
// from our own test journal, never lifted from Day One's marketing.
// ============================================================

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  ready: boolean;
  /** Who owes the capture, for slots that aren't ready yet. */
  status?: "needs-phil-capture";
}

export interface Demo {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Accessible name; the captions are burned into the video. */
  label: string;
  caption: string;
}

const dir = "/screenshots/compare";
const size = { width: 1600, height: 1000 } as const;

export const shots = {
  // ---- /vs/day-one ----
  vsHero: {
    src: `${dir}/dayspring-hero-entry.webp`,
    ...size,
    alt: "A Dayspring journal entry with Psalm 112:7 set into the page as a Scripture block, followed by a prayer for Dad before Thursday's results.",
    caption: "A morning in Dayspring: the passage and the prayer sit in the entry, in the line where they happened.",
    ready: true,
  },
  vsSlashMenu: {
    src: `${dir}/dayspring-slash-menu.webp`,
    ...size,
    alt: "Dayspring's slash menu open mid-entry, offering /scripture, /pray, /sense and /ritual.",
    caption: "Type / mid-sentence for Scripture, a prayer, a word or impression, or a ritual.",
    ready: true,
  },
  vsScriptureResults: {
    src: `${dir}/dayspring-scripture-results.webp`,
    ...size,
    alt: "Dayspring's /scripture search for “afraid of bad news”, with Psalm 112:7 as the top ESV result above Isaiah 41:10 and Proverbs 3:25.",
    caption: "“Afraid of bad news” finds Psalm 112:7, word for word from the ESV.",
    ready: true,
  },
  vsRitualExamen: {
    src: `${dir}/dayspring-ritual-examen.webp`,
    ...size,
    alt: "The Daily Examen open in Dayspring at movement two of five, Gratitude, with its prompt and the writer's answer, beside a list of other practices.",
    caption: "The Daily Examen laid over the page: a place to begin, not a script.",
    ready: true,
  },
  vsLamp: {
    src: `${dir}/dayspring-lamp-all.webp`,
    ...size,
    alt: "Dayspring's Lamp showing the books of the Bible lit by how often the writer's entries touched them this year, with Psalms brightest.",
    caption: "The Lamp: every book of the Bible, lit by how often your own writing touched it.",
    ready: true,
  },
  vsLampBook: {
    src: `${dir}/dayspring-lamp-book.webp`,
    ...size,
    alt: "The Lamp opened to Psalms with touched chapters lit; Psalm 112:7 is shown beside the writer's own sentences from November 2026 and April 2024.",
    caption: "Open a book and the passage sits beside your own sentences, quoted exactly, with their dates.",
    ready: true,
  },
  vsAltarSubjects: {
    src: `${dir}/dayspring-altar-subjects.webp`,
    ...size,
    alt: "Prayers about Dad's diagnosis gathered by subject from March to October, each logged prayer in order among the entries written around it.",
    caption: "The Altar gathers prayers by subject, beside what you wrote afterwards.",
    ready: true,
  },
  vsAscent: {
    src: `${dir}/dayspring-ascent.webp`,
    ...size,
    alt: "Dayspring's Ascent at the year height: “Looking back down the year”, a line climbing from January to November, and the threads the year kept returning to.",
    caption: "The Ascent steps back from the days to the season and the year.",
    ready: true,
  },
  vsImportPanel: {
    src: `${dir}/dayspring-import-panel.webp`,
    ...size,
    alt: "Dayspring's Import & backup settings with Day One selected and a Day One JSON export dropped in, ready to inspect.",
    caption: "Settings → Import & backup, with a Day One export dropped in.",
    ready: true,
  },

  // ---- /import/day-one ----
  importSummary: {
    src: `${dir}/dayspring-import-summary.webp`,
    ...size,
    alt: "Dayspring's import summary: 412 entries brought in from Day One, spanning 2019 to 2026, with 88 photos and 2 skipped video files.",
    caption: "The import summary: how many entries came in, the years they span, and anything skipped.",
    ready: true,
  },
  importDayOneExport: {
    src: `${dir}/day-one-export-mac.webp`,
    ...size,
    alt: "Day One's export dialog with the JSON format selected.",
    caption: "Day One for Mac: File → Export, with JSON selected.",
    ready: false,
    status: "needs-phil-capture",
  },
  importPanel: {
    src: `${dir}/dayspring-import-panel.webp`,
    ...size,
    alt: "Dayspring's Import & backup settings with the Day One card selected and a Day One .zip dropped in, ready to inspect.",
    caption: "Settings → Import & backup, with Day One chosen and the .zip dropped in.",
    ready: true,
  },
  importPreview: {
    src: `${dir}/dayspring-import-preview.webp`,
    ...size,
    alt: "Dayspring's Day One import preview: 412 entries, a date range from 2019 to 2026, 88 photos, and 2 skipped video files, before anything is written.",
    caption: "Before anything is written: the entries found, the date range, and any skipped files with the reason.",
    ready: true,
  },
  importProgress: {
    src: `${dir}/dayspring-import-progress.webp`,
    ...size,
    alt: "Dayspring importing from Day One: 412 entries saved on their original dates while photos upload, 64 of 88.",
    caption: "Entries are written first, on their original dates; photos follow.",
    ready: true,
  },
  importEntriesDates: {
    src: `${dir}/dayspring-entries-dates.webp`,
    ...size,
    alt: "Dayspring's pages view with imported entries on their original dates and a year rail running from 2026 back to 2019.",
    caption: "Every entry on its original date, across the years it was written.",
    ready: true,
  },
  importLamp: {
    src: `${dir}/dayspring-lamp-all.webp`,
    ...size,
    alt: "Dayspring's Lamp lit by Scripture references found in imported Day One entries, with Psalms brightest.",
    caption: "The Lamp after an import, lit by the passages your past entries already touched.",
    ready: true,
  },
} as const satisfies Record<string, Shot>;

export const demos = {
  vsDayOne: {
    src: `${dir}/dayspring-vs-day-one-demo.mp4`,
    poster: `${dir}/dayspring-hero-entry.webp`,
    width: 1280,
    height: 720,
    label: "Thirty-second silent demo of Dayspring, with captions",
    caption:
      "Thirty seconds, no sound: a Day One export dropped in, entries on their original dates, /scripture mid-sentence, the Ascent and the Lamp.",
  },
  importDayOne: {
    src: `${dir}/dayspring-import-day-one-demo.mp4`,
    poster: `${dir}/dayspring-import-summary.webp`,
    width: 1280,
    height: 720,
    label: "Thirty-second silent demo of importing a Day One journal into Dayspring, with captions",
    caption:
      "The whole import in thirty seconds, no sound: export, drop in the .zip, review, import, and the Lamp lights up.",
  },
} as const satisfies Record<string, Demo>;

export type ShotId = keyof typeof shots;
