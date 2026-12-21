// ============================================================
// /vs/day-one — "Dayspring vs. Day One". Copy from the Director of
// Marketing's draft (dayspring-vs-day-one.md, Dec 21, 2026). Competitor facts
// were checked live that day; the sources line under the table says where.
// Inline HTML (<strong>, <em>, <code>, <a>) is rendered with set:html.
// Keep the tone: calm, no dunking, and say plainly where Day One is better.
// ============================================================

import type { FaqItem } from "../../lib/schema";

export const vsDayOne = {
  path: "/vs/day-one",
  meta: {
    title: "Dayspring vs. Day One: Which Journal Fits Your Faith?",
    description:
      "An honest comparison of Day One and Dayspring for Christians: craft, privacy, encryption, spiritual practices, platforms and price.",
  },
  schemaDescription:
    "A journal built for spiritual growth. Scripture, prayer and contemplative practices in the page, with your own words read back over weeks, seasons and years.",

  hero: {
    eyebrow: "Dayspring vs. Day One",
    heading: "Dayspring vs. Day One: an honest comparison <em>for people who pray as they write</em>",
    verdictLabel: "The short verdict.",
    verdict:
      "Day One is one of the best-made journals there is. It has more than 15 million downloads, end-to-end encryption on every plan, and apps on Android and Windows as well as Apple devices. If you want a beautiful record of your life, with photos, audio and printed books, you may not need anything else. Dayspring is narrower on purpose. It is a journal for the inner life of a Christian, with Scripture, prayer and old practices of the church built into the page, and it reads your own words back to you over weeks, seasons and years. It also gives up something Day One has: it is not end-to-end encrypted. This page lays out that trade plainly.",
    byline:
      "Written by the team behind Dayspring. We'll be clear about where Day One is the better choice, because for many people it is.",
  },

  table: {
    heading: "Side by side",
    columns: ["Day One", "Dayspring"] as const,
    rows: [
      {
        label: "What it is",
        dayOne: "A general-purpose journal for recording your life",
        dayspring:
          "A journal built for spiritual growth: Scripture, prayer and contemplative practice in the page",
      },
      {
        label: "Price",
        dayOne:
          "<strong>Basic</strong> free. <strong>Silver</strong> $49.99/yr. <strong>Gold</strong> $74.99/yr. Free 1-month trial of a paid plan, started in the app.",
        dayspring:
          "One plan with everything included. <strong>Web/Mac:</strong> $64/yr or $7/mo. <strong>iPhone/iPad (App Store):</strong> $69.99/yr or $7.99/mo. 14-day trial, no card.",
      },
      {
        label: "Platforms",
        dayOne: "iPhone, iPad, Mac, Apple Watch, <strong>Android</strong>, <strong>Windows</strong>, web",
        dayspring:
          "iPhone, iPad, Mac, web (any modern browser). <strong>No Android or Windows app.</strong>",
      },
      {
        label: "Core workflow",
        dayOne:
          "Write entries, add photos, video, audio, drawings and location. Revisit with On This Day, calendar, map and search.",
        dayspring:
          "Write on a plain page. Type <code>/</code> for <code>/scripture</code>, <code>/pray</code>, <code>/sense</code> or <code>/ritual</code>. Return through the Lamp, the Altar and the Ascent.",
      },
      {
        label: "Looking back",
        dayOne: "On This Day memories, calendar and map views",
        dayspring:
          "Week, month, season and year read back in your own words. Every passage you've written, lit across the Bible. Prayers gathered by subject.",
      },
      {
        label: "Structure / practices",
        dayOne: "Daily prompts, prompt library, templates",
        dayspring:
          "/ritual lays contemplative forms over the page (for example the Daily Examen, Lectio Divina and the Prayer of Recollection) as scaffolding, never as a script",
      },
      {
        label: "Encryption",
        dayOne:
          "<strong>End-to-end encryption</strong>, the default for new journals once an encryption key is set up",
        dayspring:
          "Encrypted in transit and at rest, but <strong>not end-to-end</strong>. Dayspring holds the key, because its reflections need the server to be able to read your entries. Dayspring says this openly.",
      },
      {
        label: "AI stance",
        dayOne:
          "AI is optional and part of Gold: Daily Chat, summaries, prompts, image generation. Day One says entries aren't used to train AI models unless you explicitly allow it.",
        dayspring:
          "A language model chooses which of <em>your</em> sentences to show you. It never writes summaries in its own words or tells you what a passage means. Entries are never used for training.",
      },
      {
        label: "Photos & media",
        dayOne:
          "Photos on every plan (1 per entry on Basic). Unlimited photos and video, audio and transcription, drawing on Silver and up.",
        dayspring:
          "Photos in entries (drag, paste or <code>/image</code>), with captions. Short videos. Voice dictation and handwriting page scan.",
      },
      {
        label: "Habits",
        dayOne: "Journal streaks and reminders",
        dayspring: "No streaks, badges or scores, by design",
      },
      {
        label: "Sharing & print",
        dayOne: "Shared journals. Printed hardcover or paperback books.",
        dayspring:
          "No shared journals, no printed books. Export everything as Markdown with photos as real files.",
      },
      {
        label: "Bringing history",
        dayOne: "Exports to JSON, PDF, Markdown/plain text and CSV",
        dayspring:
          "Imports Day One JSON exports and Diarly Markdown exports, keeping original dates",
      },
      {
        label: "Best for",
        dayOne:
          "Life-logging, photo memories, families, Android and Windows users, anyone who wants end-to-end encryption",
        dayspring:
          "Christians who want their journal to hold prayer and Scripture, and to show them over time what God has been doing",
      },
    ],
    sources:
      "Day One prices and features: dayoneapp.com/plans, /features and /guides/ai-features/ai-features, checked Dec 21, 2026. Dayspring prices: usedayspring.app FAQ and App Store listing, checked Dec 21, 2026.",
  },

  dayOneExcellent: {
    heading: "Where Day One is excellent",
    paragraphs: [
      "Day One has spent more than a decade getting the everyday parts of journaling right. It's fast to capture a moment from your phone, your watch, an email or a Shortcut. It adds the time, place and weather without being asked. It keeps separate journals for separate parts of life. Its On This Day view brings back where you were a year ago, and people who have kept a Day One library for ten years talk about it as one of their most prized possessions.",
      "Its privacy design is also a real strength. End-to-end encryption is the default for new journals once you've set up an encryption key, so Day One's servers hold a copy they can't read. For a journal, that matters.",
      "None of that changes if you move to Dayspring. We're not trying to out-Day-One Day One.",
    ],
  },

  dayspringDifferent: {
    heading: "Where Dayspring is different",
    intro:
      "Dayspring starts from a different question. Not \u201chow do I record my life?\u201d but \u201chow do I see what God has been doing in it?\u201d",
    points: [
      {
        title: "The page holds the inner life.",
        body: "Type <code>/</code> mid-sentence and you can set a Scripture passage right in the line you're writing, word for word from the ESV, even if you only half-remember it (\u201cnot afraid of bad news\u201d finds Psalm 112:7). You can lay down a prayer with <code>/pray</code>, note a word or impression with <code>/sense</code>, or open a <code>/ritual</code>.",
      },
      {
        title: "Old practices, as scaffolding.",
        body: "/ritual offers forms the church has prayed for centuries, such as the Daily Examen, Lectio Divina, Psalmic Lament and the Prayer of Recollection. They give you somewhere to begin without telling you what to say.",
      },
      {
        title: "Your words, read back.",
        body: "The <strong>Ascent</strong> shows your journal from four heights: a week, a month, a season and a year. The <strong>Lamp</strong> is the whole Bible as a map, lit by the passages your writing has touched. The <strong>Altar</strong> gathers the prayers you logged by the people, places and matters you keep bringing to God.",
      },
      {
        title: "Nothing invented.",
        body: "Facts are counted in code, and quotes are your own sentences, reproduced exactly. There are no streaks, badges or scores, and no verdict on your walk with God.",
      },
    ],
  },

  situations: {
    heading: "Four real situations",
    items: [
      {
        title: "You journal every morning before work, and prayer is part of it",
        dayOne:
          "You can write a prayer in any entry, and many people keep a dedicated prayer journal. Templates help you keep a consistent shape. Nothing stops you from building a rich devotional practice there.",
        dayspring:
          "A prayer you log with <code>/pray</code> is kept as a prayer. It gathers on the Altar by subject, so the thing you've been bringing to God for months shows up in one place, next to what you wrote about it afterwards.",
        trade:
          "If prayer is one thread among many in a general journal, Day One is plenty. If you want your prayers kept and gathered as prayers, that's what Dayspring is built for.",
      },
      {
        title: "You want to look back on a hard season",
        dayOne:
          "On This Day shows you entries from this date in past years, and the calendar and map views help you move through time and place.",
        dayspring:
          "The Ascent steps back from the days to the month, the season and the year. It shows the lines you kept returning to, the verse that recurred, and a prayer beside its first signs, all quoted from what you wrote.",
        trade:
          "Day One's look back is a return to a moment. Dayspring's is a view of a stretch of time. Which one you want depends on what you're hoping to see.",
      },
      {
        title: "Privacy is the deciding factor",
        dayOne:
          "End-to-end encryption means the company can't read your synced journal. Using Day One's optional AI features temporarily decrypts the content they need, which Day One discloses.",
        dayspring:
          "Your writing is encrypted in transit and at rest, but Dayspring holds the key. It says so in plain words on its <a href=\"/privacy\">privacy page</a>, because the Lamp, the Altar and the Ascent need the server to be able to read your entries. Dayspring doesn't sell your entries or train on them, and says it never reads them.",
        trade:
          "If \u201cno one but me can technically read this\u201d is non-negotiable, choose Day One. If you're comfortable with the trade Dayspring describes, and you want what it makes possible, Dayspring is built for you.",
      },
      {
        title: "Your journal is mostly photos, trips and family moments",
        dayOne:
          "Photos, video, audio, drawings, location and printed books are central. It's built to preserve a life as you lived it.",
        dayspring:
          "You can add photos, short videos, dictation and scanned handwriting, but the centre of gravity is words, prayer and Scripture.",
        trade: "For a photo-heavy life log, Day One is the stronger tool.",
      },
    ],
  },

  stayWithDayOne: {
    heading: "Who should stay with Day One",
    items: [
      "<strong>You use Android or Windows.</strong> Dayspring has no Android or Windows app. You could use it in a browser, but Day One has native apps for both.",
      "<strong>End-to-end encryption matters most to you.</strong> Day One offers it. Dayspring doesn't.",
      "<strong>Your journal is a record of your life:</strong> photos, trips, milestones, family memories. Day One's media, map view and printed books serve that well.",
      "<strong>You want a printed book of your journal.</strong> Day One prints hardcover and paperback books. Dayspring doesn't.",
      "<strong>You journal with others.</strong> Day One has shared journals. Dayspring is for one person's writing.",
      "<strong>You like streaks, prompts and reminders</strong> to keep the habit going. Day One offers them. Dayspring deliberately leaves them out.",
      "<strong>You want a free journal.</strong> Day One Basic is free with unlimited text entries. Dayspring is a paid subscription after its trial.",
      "<strong>You want AI to help you reflect in conversation,</strong> such as Daily Chat or generated prompts. Day One Gold offers that. Dayspring's AI only selects and arranges your own words.",
    ],
  },

  dayspringFor: {
    heading: "Who Dayspring is for",
    items: [
      "You're a Christian, or on the way, and your journal is where you pray, wrestle and notice God.",
      "You've written for years and rarely gone back, and you want a way in that shows you the shape of your life with God.",
      "You want Scripture and prayer kept <em>as</em> Scripture and prayer, not just as text in an entry.",
      "You want a journal that never writes your spiritual life for you, and never scores it.",
      "You already have years in Day One and want to bring them, so the long view starts with your real history.",
    ],
  },

  bring: {
    heading: "Bringing your Day One journal",
    intro: "You don't start over. Dayspring imports a Day One <strong>JSON</strong> export on your Mac or in a browser:",
    steps: [
      "In Day One, export your journal as <strong>JSON</strong> (on Mac: <strong>File → Export</strong>, then <strong>JSON</strong>). Include media if you want your photos.",
      "In Dayspring, go to <strong>Settings → Import &amp; backup</strong> and drop in the <code>.zip</code>, or the unzipped folder.",
      "Check the summary, then look at the Lamp and the Ascent. Dayspring scans imported entries for Scripture references after the import, and the higher views of the Ascent fill in as your history is processed in the background.",
    ],
    after:
      "Your original dates and times are kept, tags carry over, and each Day One journal's name becomes a tag. Photos come across. Audio recordings and PDFs don't. Importing isn't available on iPhone, so do it on a Mac or in a browser. Full walkthrough: <a href=\"/import/day-one\">How to import Day One into Dayspring</a>.",
  },

  tryIt: {
    heading: "Try it honestly",
    body: "Start the 14-day trial. No card is needed. Import your Day One journal on your Mac or in the browser, write the way you already write for a couple of weeks, and then open the Ascent and the Lamp. If Dayspring doesn't show you something about your life with God that you couldn't see before, stay with Day One. Your Day One journal is untouched either way, and you can export everything from Dayspring as plain Markdown at any time, even if your trial has ended.",
    primary: { label: "Start your 14-day trial", href: "/" },
    secondary: { label: "Import from Day One", href: "/import/day-one" },
  },

  faqHeading: "FAQ",
  faqs: [
    {
      q: "Is Dayspring a replacement for Day One?",
      a: "For some people, yes. For others, no. Dayspring is built for spiritual growth: Scripture, prayer and contemplative practice in the page, and your own words read back over time. If you want a general life journal, photo memories, printed books, Android or Windows apps, or end-to-end encryption, Day One is the better fit.",
    },
    {
      q: "Is Dayspring end-to-end encrypted?",
      a: "No. Dayspring encrypts your writing in transit and at rest, but it holds the key, because its reflections need the server to be able to read your entries. It says this plainly on its <a href=\"/privacy\">privacy page</a>. Day One offers end-to-end encryption.",
    },
    {
      q: "Does Dayspring train AI on my entries?",
      a: "No. Dayspring says your entries are never sold and never used to train models. Day One says its entries aren't used to train AI models unless you explicitly give permission.",
    },
    {
      q: "Can I use Dayspring on Android?",
      a: "There's no Android app. Dayspring runs on iPhone, iPad, Mac and the web.",
    },
    {
      q: "How much does Dayspring cost compared with Day One?",
      a: "Dayspring is $64 a year or $7 a month on the web and Mac, and $69.99 a year or $7.99 a month on iPhone and iPad. Day One Basic is free, Silver is $49.99 a year and Gold is $74.99 a year.",
    },
    {
      q: "Will my Day One journal change if I import it?",
      a: "No. Importing reads a copy you exported. Your Day One journal stays as it is.",
    },
  ] satisfies FaqItem[],

  colophon: "Dayspring is made by Made for Greatness Labs.",
} as const;
