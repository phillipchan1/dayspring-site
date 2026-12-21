// ============================================================
// Screenshot slots for the Day One pages (/vs/day-one, /import/day-one).
//
// To swap a capture in: export it @2x, drop `{file}.png` and `{file}@2x.png`
// into public/screenshots/compare/, then set `ready: true` on its entry.
// Nothing else changes — the frame keeps the same aspect ratio, so there is
// no layout shift. Until then the slot renders either a native app mock
// (`fallback: "mock"`, passed in by the page) or a styled placeholder.
//
// Rules from the brief: real UI only, demo data only. Day One UI is captured
// from our own test journal, never lifted from Day One's marketing.
// ============================================================

export interface Shot {
  /** Filename stem under /public/screenshots/compare/. */
  file: string;
  /** Intrinsic CSS px of the capture (the @1x size). */
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** What the slot shows until a capture lands. */
  fallback: "placeholder" | "mock";
  /** "split" draws two labelled panes in the placeholder. */
  frame?: "window" | "split";
  panes?: readonly [string, string];
  /** Flip to true once the PNGs are in public/screenshots/compare/. */
  ready: boolean;
}

export const shots = {
  // ---- /vs/day-one ----
  vsHero: {
    file: "vs-day-one-hero",
    width: 1120,
    height: 540,
    frame: "split",
    panes: ["Day One", "Dayspring"],
    alt: "A Day One journal entry beside a Dayspring entry with a Scripture passage and a prayer set into the page.",
    caption:
      "The same morning, written in each. Day One on the left; Dayspring on the right, with Psalm 112:7 and a prayer set into the page.",
    fallback: "placeholder",
    ready: false,
  },
  vsSlashMenu: {
    file: "vs-slash-menu",
    width: 560,
    height: 420,
    alt: "Dayspring's slash menu offering Scripture, prayer, sense and ritual inside an entry.",
    caption: "Type / mid-sentence: Scripture, a prayer, a word or impression, or a ritual, right in the line.",
    fallback: "mock",
    ready: false,
  },
  vsLamp: {
    file: "vs-lamp",
    width: 560,
    height: 420,
    alt: "Dayspring's Lamp showing the books of the Bible lit by how often the writer's entries touched them.",
    caption: "The Lamp: the books of the Bible, lit by how often your own writing touched them.",
    fallback: "mock",
    ready: false,
  },
  vsImportPanel: {
    file: "vs-import-panel",
    width: 960,
    height: 560,
    alt: "Dayspring's import panel ready to receive a Day One JSON export.",
    caption: "Settings → Import & backup, with a Day One export dropped in.",
    fallback: "placeholder",
    ready: false,
  },

  // ---- /import/day-one ----
  importSummary: {
    file: "import-summary",
    width: 1120,
    height: 540,
    alt: "Dayspring's import summary showing entries brought in from Day One across several years.",
    caption: "The import summary: how many entries came in, and the years they span.",
    fallback: "placeholder",
    ready: false,
  },
  importDayOneExport: {
    file: "import-day-one-export-mac",
    width: 960,
    height: 560,
    alt: "Day One's export dialog with the JSON format selected.",
    caption: "Day One for Mac: File → Export, with JSON selected. Captured from our own test journal.",
    fallback: "placeholder",
    ready: false,
  },
  importPreview: {
    file: "import-preview",
    width: 960,
    height: 560,
    alt: "Dayspring's import preview showing the entries found in a Day One export and the date range.",
    caption: "Before anything is written: the entries found, the earliest and latest dates, and any skipped files.",
    fallback: "placeholder",
    ready: false,
  },
  importLamp: {
    file: "import-lamp",
    width: 560,
    height: 420,
    alt: "Dayspring's Lamp lit by Scripture references found in imported Day One entries.",
    caption: "The Lamp after an import, lit by the passages your past entries already touched.",
    fallback: "mock",
    ready: false,
  },
} as const satisfies Record<string, Shot>;

export type ShotId = keyof typeof shots;

export function shotSrc(shot: Shot) {
  return {
    src: `/screenshots/compare/${shot.file}.png`,
    src2x: `/screenshots/compare/${shot.file}@2x.png`,
  };
}
