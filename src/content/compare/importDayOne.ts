// ============================================================
// /import/day-one — "Bring your Day One journal into Dayspring". Copy from
// the Director of Marketing's draft (dayspring-import-day-one.md, Dec 21,
// 2026), checked against help/bring-your-journal, Day One's export guide and
// the importer code. Inline HTML is rendered with set:html.
// ============================================================

import type { FaqItem, HowToStep } from "../../lib/schema";

export const SUPPORT_EMAIL = "hello@usedayspring.app";

export const importDayOne = {
  path: "/import/day-one",
  meta: {
    title: "Import Day One into Dayspring: Keep Your Original Dates",
    description:
      "Move your Day One journal into Dayspring: export as JSON, drop in the zip, and keep your original dates, tags and photos. What transfers, and what doesn't.",
  },
  schemaDescription:
    "A journal built for spiritual growth, with import from Day One and Diarly that keeps original dates.",

  hero: {
    eyebrow: "Import · Day One",
    heading: "Bring your Day One journal <em>into Dayspring</em>",
    summaryLabel: "The short version.",
    summary:
      "Export your journal from Day One as <strong>JSON</strong>, then drop the <code>.zip</code> into Dayspring on your Mac or in a browser. Your entries arrive on their original dates, with their tags, and your photos come with them. For a typical journal this takes about a minute. A large, photo-heavy archive takes longer while the photos upload. Your Day One journal isn't changed, and nothing is rewritten.",
  },

  before: {
    heading: "Before you start",
    items: [
      "<strong>Use a Mac or a browser.</strong> Importing is turned off on iPhone and iPad, because Day One exports can be hundreds of megabytes and unpacking them on a phone is unreliable. Once the import finishes, your entries sync to your phone.",
      "<strong>Export as JSON.</strong> Dayspring reads Day One's JSON export. PDF and plain-text exports won't work.",
      "<strong>Include your media</strong> if you want your photos. In Day One's JSON export you can choose to include media.",
      "<strong>Keep your Day One journal.</strong> Exporting makes a copy. Nothing is removed from Day One.",
    ],
  },

  stepsHeading: "Step by step",
  step1: {
    title: "Export from Day One as JSON",
    platforms: [
      {
        label: "On a Mac",
        steps: [
          "Open Day One.",
          "To export everything, choose <strong>File → Export</strong>, then <strong>JSON</strong>. To export one journal, right-click it in the journal list and choose <strong>Export → JSON</strong>.",
          "Include media if you want your photos, and save the <code>.zip</code>.",
        ],
      },
      {
        label: "On an iPhone or iPad",
        steps: [
          "Open Day One and go to <strong>Settings → Import/Export</strong>.",
          "Choose the journal, set the date range (or leave it as all entries), and choose <strong>JSON</strong>.",
          "Save the <code>.zip</code> somewhere you can reach from your Mac or browser, such as Files, iCloud Drive or AirDrop.",
        ],
      },
    ],
    otherPlatforms:
      "<strong>On Android, the web or Windows:</strong> Day One can export JSON on these platforms too. Day One notes that JSON export from its web and Windows apps can occasionally fail or produce an empty file. If that happens, export from the iPhone, iPad or Mac app instead.",
    zipNote: "The <code>.zip</code> holds one JSON file per journal, plus folders for media if you included it.",
  },
  step2: {
    title: "Open the import panel in Dayspring",
    steps: [
      "Open Dayspring on your <strong>Mac</strong> or in a <strong>browser</strong> and sign in.",
      "Go to <strong>Settings → Import &amp; backup</strong>.",
      "Choose <strong>Day One</strong>.",
    ],
  },
  step3: {
    title: "Drop in the export",
    paragraphs: [
      "Drag the <code>.zip</code> onto the import panel, or drag in the unzipped folder. Every journal in the export comes in at once.",
      "Dayspring reads the archive on your own computer and shows you what it found, including the number of entries and the date range, before anything is written. If a file can't be read, it's listed as skipped with the reason, so you can see exactly what didn't come in.",
    ],
  },
  step4: {
    title: "Import, then look around",
    intro: "Confirm the import. Dayspring writes the entries, then uploads photos, showing progress for each. When it finishes:",
    items: [
      "Open your entries. A decade of writing should sit across that decade, not all on today.",
      "Open <strong>the Lamp</strong> (<kbd>⌘3</kbd>). Dayspring scans imported entries for Scripture references right after the import, on your device. If the Lamp still looks thin, go to <strong>Settings → Import &amp; backup</strong> and use the Scripture references scan there.",
      "Open <strong>the Ascent</strong> (<kbd>⌘2</kbd>) and <strong>the Altar</strong> (<kbd>⌘4</kbd>). Your history is processed in the background after an import, so the higher views may take a little while to fill in the first time.",
    ],
  },

  transfers: {
    heading: "What transfers, and what doesn't",
    columns: ["From your Day One export", "In Dayspring"] as const,
    rows: [
      {
        item: "Entry text, with Markdown formatting",
        status: "yes",
        verdict: "Transfers.",
        note: "Day One's formatting marks are cleaned up so the text reads as you wrote it.",
      },
      { item: "Original date and time of each entry", status: "yes", verdict: "Transfers, exactly.", note: "" },
      {
        item: "Time zone, location and weather recorded by Day One",
        status: "yes",
        verdict: "Kept",
        note: "as the quiet note of when and where you wrote, where Day One recorded them.",
      },
      { item: "Tags", status: "yes", verdict: "Transfer.", note: "" },
      {
        item: "Separate Day One journals",
        status: "yes",
        verdict: "Come in together.",
        note: "Each journal's name becomes a tag, so you can still filter by it.",
      },
      {
        item: "Photos",
        status: "yes",
        verdict: "Transfer",
        note: "when they're in the export. If a photo can't be found or uploaded, Dayspring reports it.",
      },
      { item: "Starred / favorite status", status: "no", verdict: "Not carried over", note: "as a star." },
      { item: "Audio recordings", status: "no", verdict: "Don't transfer.", note: "" },
      { item: "Videos", status: "no", verdict: "Don't transfer.", note: "The importer brings in photos only." },
      { item: "PDF attachments", status: "no", verdict: "Don't transfer.", note: "" },
      { item: "Entries missing a valid date", status: "skip", verdict: "Skipped,", note: "and listed with the reason." },
    ] as const,
    twiceTitle: "Importing twice is safe.",
    twice:
      "Dayspring recognises entries it has already imported by their Day One ID, so running the same export again doesn't create duplicates, and it won't overwrite edits you've made in Dayspring since.",
  },

  promise: {
    heading: "Our promise about your words",
    items: [
      {
        title: "Nothing is invented.",
        body: "Dayspring doesn't rewrite, summarise or add to what you wrote. Imported entries are your entries, on your dates.",
      },
      {
        title: "We never train on your entries.",
        body: "Your writing isn't sold, and no model learns from it.",
      },
      {
        title: "The import runs on your computer.",
        body: "The archive is read in your browser or the Mac app, and the entries go straight into your journal. It isn't sent to an outside company to be processed.",
      },
      {
        title: "Straight about encryption.",
        body: "Dayspring encrypts your writing in transit and at rest, but it isn't end-to-end encrypted. The <a href=\"/privacy\">privacy page</a> explains why.",
      },
      {
        title: "You can always leave.",
        body: "Download a <a href=\"/help/download-a-backup\">backup of everything</a>, any time, as Markdown with your photos as real files.",
      },
    ],
  },

  trouble: {
    heading: "If something goes wrong",
    items: [
      {
        problem: "Dayspring says there are no dated entries.",
        fix: "The file is probably a PDF or plain-text export. Export again as JSON.",
      },
      {
        problem: "The zip is empty or the export failed.",
        fix: "Day One notes this can happen with JSON export from its web or Windows apps. Export from the iPhone, iPad or Mac app instead.",
      },
      {
        problem: "Photos are missing.",
        fix: "Check that you included media when you exported. The import summary reports photos that couldn't be found or uploaded.",
      },
      {
        problem: "The Lamp looks emptier than your life.",
        fix: "Run the Scripture references scan in <strong>Settings → Import &amp; backup</strong>.",
      },
      {
        problem: "You're on your phone.",
        fix: "Import on your Mac or in a browser. Your entries will sync to your phone afterwards.",
      },
    ],
    stuck: `Still stuck? Email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.`,
  },

  faqHeading: "FAQ",
  faqs: [
    {
      q: "How long does it take to import Day One into Dayspring?",
      a: "For a typical journal, about a minute. Large archives with many photos take longer while the photos upload.",
    },
    {
      q: "Which Day One export format does Dayspring need?",
      a: "JSON. PDF and plain-text exports won't work. Include media if you want your photos.",
    },
    {
      q: "Can I import from Day One on my iPhone?",
      a: "No. Importing is available on the Mac app and in a browser. You can export from Day One on your iPhone, then import on a Mac or in a browser. Your entries sync to your phone afterwards.",
    },
    {
      q: "Will importing change my Day One journal?",
      a: "No. You import a copy you exported. Your Day One journal stays as it is.",
    },
    {
      q: "Does Dayspring change or summarise my imported entries?",
      a: "No. Nothing is invented. Your entries arrive as you wrote them, on their original dates.",
    },
    {
      q: "What happens to my separate Day One journals?",
      a: "They all come in together, and each journal's name becomes a tag.",
    },
    {
      q: "Can I import the same export twice?",
      a: "Yes. Dayspring skips entries it already imported, so you won't get duplicates.",
    },
  ] satisfies FaqItem[],

  howTo: {
    name: "How to import a Day One journal into Dayspring",
    steps: [
      {
        name: "Export from Day One as JSON",
        text: "In Day One, export your journal as JSON and save the .zip. Include media if you want your photos.",
      },
      {
        name: "Open the import panel",
        text: "In Dayspring on your Mac or in a browser, go to Settings, then Import & backup, and choose Day One.",
      },
      {
        name: "Drop in the export",
        text: "Drag the .zip, or the unzipped folder, onto the import panel and review what Dayspring found.",
      },
      {
        name: "Import and look around",
        text: "Confirm the import, then check your entries, the Lamp, the Ascent and the Altar.",
      },
    ] satisfies HowToStep[],
  },

  close: {
    heading: "Bring your years <em>with you.</em>",
    primary: { label: "Start your 14-day trial", href: "/" },
    secondary: { label: "Compare: Dayspring vs. Day One", href: "/vs/day-one" },
  },

  colophon:
    "Dayspring is made by Made for Greatness Labs. Comparing the two journals? Read <a href=\"/vs/day-one\">Dayspring vs. Day One</a>.",
} as const;
