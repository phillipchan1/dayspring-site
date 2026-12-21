# Screenshot slots

Real product screenshots are dropped into `public/screenshots/` and swapped in
**without touching layout**. Every slot renders inside `<PhoneFrame>` (or a
matching desktop frame) with `width`/`height` set so there's **no layout shift**
when the real asset replaces the placeholder.

Rules:

- Export at **@2x** (retina). Provide both `{name}.png` and `{name}@2x.png`.
- The frame components (`PhoneFrame`) clip to a rounded screen — export the raw
  app screen, no device chrome (the frame supplies the chrome).
- Always pass `width` + `height` (intrinsic CSS px) so the box reserves space.
- Never drop a bare rectangular screenshot into a section. It always goes in a frame.

## How to wire a real screenshot

`PhoneFrame` already accepts a `screenshot` prop. Replace a native-mock slot like:

```astro
<PhoneFrame width={160} rotate={3} />  {/* with a screenshot: */}
<PhoneFrame
  width={300}
  rotate={3}
  screenshot={{
    src: "/screenshots/home-wins.png",
    src2x: "/screenshots/home-wins@2x.png",
    width: 300,
    height: 640,
    alt: "Dayspring on iPhone showing the day's three wins",
  }}
/>
```

## Slots

| Slot key        | Page                 | Where                              | Frame       | Native mock today    | Target file(s)                | Intrinsic size |
| --------------- | -------------------- | ---------------------------------- | ----------- | -------------------- | ----------------------------- | -------------- |
| `app-editor`    | `/` + `/features`    | Editor showcase (`<AppMock>`)      | app window  | `<AppMock>` (CSS)    | `app-editor.png` / `@2x`      | 860 × ~520     |
| `home-letter`   | `/` (Home)           | Year-in-review (`<LetterCard>`)    | none/native | `<LetterCard>` (CSS) | optional — intentionally native | —            |

> `<AppMock>` is a **native HTML/CSS recreation of the real desktop app**
> (rail + entries sidebar + editor), so it stays crisp and themed. It's used on
> both Home and the `/features` editor deep dive. Swap it for a real screenshot
> only if a capture reads better — and if so, drop the capture into a matching
> desktop frame at the size above so there's no layout shift.

## Day One pages (`/vs/day-one`, `/import/day-one`)

Every capture and demo lives in one map, [`src/content/compare/shots.ts`](src/content/compare/shots.ts),
with its alt text and caption. Files are in `public/screenshots/compare/`:

- **Screenshots:** `.webp` at **1600 × 1000** (16:10). They carry their own
  backdrop and window, so `<ShotFigure>` frames them plainly (rounded border,
  `width: 100%; height: auto`, nothing cropped or stretched).
- **Demos:** silent `.mp4` at **1280 × 720**, 30 s, captions burned in.
  `<DemoVideo>` plays them `autoplay muted loop playsinline controls
  preload="metadata"` with a `.webp` poster; visitors who prefer reduced
  motion get the poster and controls instead.

A slot with `ready: false` renders nothing, so its step stands on its text. To
add a capture: save the `.webp` at 1600 × 1000, point `src` at it, and set
`ready: true`. `npm test` checks that every ready slot's file exists at that
size, and `npm run verify:seo` checks that every image, video and poster on
both pages exists in the build.

Real UI and demo data only. Day One UI comes from our own test journal.

### `/vs/day-one`

| Slot key             | Where on the page                               | File                                  |
| -------------------- | ----------------------------------------------- | ------------------------------------- |
| `vsHero`             | Hero                                            | `dayspring-hero-entry.webp`           |
| `vsSlashMenu`        | Different → "The page holds the inner life"     | `dayspring-slash-menu.webp`           |
| `vsScriptureResults` | Same row, laid over the slash menu's corner     | `dayspring-scripture-results.webp`    |
| `vsRitualExamen`     | Different → "Old practices, as scaffolding"     | `dayspring-ritual-examen.webp`        |
| `vsLamp`             | Different → "Your words, read back"             | `dayspring-lamp-all.webp`             |
| `vsLampBook`         | Different → "Nothing invented"                  | `dayspring-lamp-book.webp`            |
| `vsAltarSubjects`    | Situation 1 (morning prayer)                    | `dayspring-altar-subjects.webp`       |
| `vsAscent`           | Situation 2 (a hard season)                     | `dayspring-ascent.webp`               |
| `vsImportPanel`      | Bringing your Day One journal                   | `dayspring-import-panel.webp`         |
| demo `vsDayOne`      | "In motion", after Different                    | `dayspring-vs-day-one-demo.mp4` (poster: `dayspring-hero-entry.webp`) |

### `/import/day-one`

| Slot key             | Where on the page                               | File                                  |
| -------------------- | ----------------------------------------------- | ------------------------------------- |
| `importSummary`      | Hero                                            | `dayspring-import-summary.webp`       |
| demo `importDayOne`  | Top of "Step by step"                           | `dayspring-import-day-one-demo.mp4` (poster: `dayspring-import-summary.webp`) |
| `importDayOneExport` | Step 1 — **not rendered** (see below)           | `day-one-export-mac.webp`             |
| `importPanel`        | Step 2                                          | `dayspring-import-panel.webp`         |
| `importPreview`      | Step 3                                          | `dayspring-import-preview.webp`       |
| `importProgress`     | Step 4, after "Confirm the import"              | `dayspring-import-progress.webp`      |
| `importEntriesDates` | Step 4, under "Open your entries"               | `dayspring-entries-dates.webp`        |
| `importLamp`         | Step 4, under "Open the Lamp"                   | `dayspring-lamp-all.webp`             |

**Still owed — `needs-phil-capture`:** only `importDayOneExport`, the native
Day One for Mac export dialog (File → Export with JSON selected), captured
from our own test journal. Until it lands, Step 1 shows its text steps alone.

## Pending slots (added when the other routes are built)

These pages need the missing copy docs (`dayspring-onepager-copy.md`,
`dayspring-manifesto.md`) before they're built. Their screenshot slots will be
documented here at that point:

- `/features` — three deep dives (editor / year-in-review / formation), each
  with a live app-element mock or framed screenshot.
- `/why`, `/privacy`, `/faq`, `/maker` — mostly text; framed screenshots only
  where they add trust.

## OG image

`public/og/dayspring-og.svg` is a placeholder OG card (1200×630). For maximum
social-scraper compatibility, render it to **PNG** at 1200×630 and save as
`public/og/dayspring-og.png`, then point `ogImage` in `src/layouts/Base.astro`
back to the `.png`.
