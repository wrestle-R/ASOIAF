# A Map of Ice and Fire

A map-led React experience for character journeys across Westeros and Essos.

- `/` — the nine-realm tour.
- `/home` — the searchable character index, with series and ready-journey filters.
- `/journeys/:seriesSlug/:characterSlug` — a character's published journey or coverage status.

## Development

From the repository root:

```bash
cd wiki
npm install
npm run dev
```

Vite runs at `http://127.0.0.1:5173` and proxies `/api` to the character service
at port `4174`. Use a Node version supported by the installed Vite and
better-sqlite3 packages (Node 22.12+ satisfies the current Vite 7 requirement).

## Production preview

```bash
npm run build
```

Run `npm start` in one terminal for the API, and `npm run preview` in another
for the built frontend. The Node service serves the API only. On Vercel, set the
project root directory to `wiki`; `vercel.json` configures the static build, API
function, and client-route rewrites.

The build prepares a read-only, metadata-only SQLite database. When the local
source dataset is unavailable, preparation downloads the published database and
verifies its size and SHA-256. Source datasets and media bytes never enter the
browser bundle or the API function. Published media loads from Vercel Blob.

## Checks

```bash
npm run check
```

With the development server running:

```bash
npm run verify:catalog
npm run verify:map
npm run verify:journeys
```

Screenshots stay in the ignored `artifacts/screenshots/` directory.

## Interface and performance

The character index uses Newsreader headings, Geist body text,
a charcoal background, gold accents and fine rules. The site name
is **A Map of Ice and Fire** throughout the interface and sharing metadata.

The catalogue includes featured journeys, responsive series filters, filter reset,
and a progress indicator for loaded characters. Cinematic map screens share a
persistent masthead and explicit previous/next controls alongside keyboard and
touch navigation.

The raven emblem appears in the header, tab icon and sharing card. Its source lives in
`public/brand-mark.svg`. Run `npm run build:brand` to regenerate the favicon, app
icons, and social card using the installed Playwright Chromium browser. Brand
assets are committed, so production builds do not need a browser.

Page components load on demand. Character journey data remains separately loaded
per character. Only Latin font subsets are bundled; other characters use the
configured system fallback. Portraits load within 240 pixels of the viewport. Each card shows
an initial until its image finishes decoding.

The API reuses an immutable processed catalogue per read-only database connection.
Successful public responses use `max-age=60`, `s-maxage=300`, and
`stale-while-revalidate=600`. Closing and replacing a connection creates a fresh
catalogue; do not mutate a dataset through an existing connection.

Filter state lives in the URL, including `status=published` for ready journeys.
Obsolete catalogue requests are aborted so late responses cannot replace newer
filter results.

## Character journey data

The catalogue covers 203 characters through Game of Thrones S8E6, House of
the Dragon S3E8 and A Knight of the Seven Kingdoms S1E6. A season starts
at the previous mapped endpoint. A gap in season numbers means that the map
has no intervening stop. The connecting curve illustrates the transition
and does not establish a particular road, flight or sailing route.

Run these commands from `wiki` to regenerate the data and verify it.

```bash
npm run prepare:db
npm run generate:journeys
npm run check
node scripts/export-journeys.mjs
```

The generator reads the Game of Thrones scene index from GitHub. To use a
local snapshot, run `npm run generate:journeys -- --got-source=/path/to/episodes.json`.
The v2.1.0 scene index has SHA-256
`fe0a596f8015c48a0ae010cf9627597d66154369f2351cf89d94df6047a55277`.
Update the generator and `scripts/journey-scene-reviews.json` when changing
a stop. Regeneration replaces the character modules and writes a local
decision log under `md/` in the repository root.

The release export at `.data/journeys.json` contains the map dimensions, the
places used by the routes and the journeys loaded by the app. Each stop
includes episode references and source links. Some links establish only
the episode or cast. The scene notes record stronger evidence and conflicts
where available. Read `depiction` and `evidenceType` before treating a marker
as travel. Context markers can identify a house seat or disguise, and
memorials can mark a burial. The coordinate audit distinguishes printed
symbols from approximate positions on the illustrated map.

For the full browser audit, start the development server, then run the
following in a second terminal from `wiki`. Set `VERIFY_BASE_URL` if Vite
uses another port. Set `GEOMETRY_ONLY=1` to skip saving screenshots.

```bash
for round in 1 2 3; do
  AUDIT_ROUND=$round node scripts/audit-journeys.mjs || exit 1
done
```

The three rounds cover six viewport sizes. Each size checks 601 character
seasons and 398 handoffs, including the marker position, visible labels,
pin spacing and endpoint alignment. Reports go to
`artifacts/screenshots/journey-recheck/` in the repository root.
