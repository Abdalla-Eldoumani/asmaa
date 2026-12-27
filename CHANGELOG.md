# Changelog

All notable changes to Asmaa are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- 89 sheets of marbled paper, one for every name and a double one for two names that are said together. `marbling.js` works them out from the number of the name, and `tools/marble.c` draws them
- An About page with the sources of the list and the meanings, how the papers are made, and a tray in which a sheet is made in front of you
- A name's page shows the verse or the hadith in full with a translation, the book and the page of every meaning, the names close to it, and what its paper is made of. `texts.js` has the verses and hadith
- Pairs are always on one sheet: on the wall, on their page, as today's names and in the quiz, which asks for both meanings
- The arrow keys and a swipe turn to the next name, and the keys 1 to 4 answer the quiz
- The names, texts and fonts are kept in the browser, so the site opens without a connection
- An icon, a share picture and a manifest
- `check-names.mjs` also checks that every name has a sheet with its pictures, that pairs share one, and that every verse and hadith is there in full
- Each view has an address (`#study/14`, `#quiz`, `#progress`), so Back, reload and a shared link work
- A footer in the three languages that names the list's source, its grading, the author and the code
- A search with no match says so and offers to clear itself
- Every name has `sources` (the scholar, the book, the page and a link to it) and a `where` (the verse or the hadith it stands in, or that it's only in the list)
- The names that scholars say in pairs, like Al-Qâbid and Al-Bâsit, have a `pairedWith`
- `check-names.mjs`, which stops an accidental edit to `names.js` and fails when a name has no source, no `where`, a hadith without a grading, or the same meaning as another name

### Changed

- The site is redesigned as a white wall with the names on sheets of marbled paper. This replaces the look of a calligraphy copybook that is described further down
- The names and the verses are set in the Hafs font of the King Fahd Complex, other Arabic in Scheherazade New and Latin text in Gentium Book Plus. The fonts are part of the site now, so no request goes to Google
- A name you know has a gold frame, and Progress shows its paper in colour between the plain ones
- A favourite is marked on the page of its name, and no longer on the wall
- Going back from a name returns to its sheet on the wall
- The security policy no longer allows inline styles or other hosts
- The room above the name of the day and the quiz name grows with the letters, so no vowel mark reaches the heading
- On a phone Browse shows one row per name instead of one plate per screen
- Text at 200% no longer pushes the page wider than a phone screen

- The interface is restyled as a calligraphy copybook: a white paper ground, near-black ink and emerald as the only accent, with an ink-ground dark scheme in ivory and emerald; text meets 4.5:1 contrast in both schemes
- Each name is set very large as a plate. Browse is a ruled contents sheet of plates instead of identical cards, and Study, Quiz and the 404 page sit in a ruled plate
- Newsreader replaces Cormorant Garamond and Plus Jakarta Sans for Latin text; Amiri stays for Arabic
- Study shows the number of the name on its plate
- Progress shows four figures as a description list beside a squared grid of 99 stars, in seven columns on phones, nine on tablets and eleven on desktop
- A wrong quiz answer is marked with a dashed border and a cross instead of red
- The asset query strings go up, so browsers that kept the old files fetch the new ones
- The meanings and the reflections of all 99 names are written again from the books of al-Khattabi, as-Sa'di, al-Ghazali, az-Zajjaj, Ibn Kathir and Ibn al-Qayyim. Each reflection says who it comes from
- Names that sounded alike now say how they differ, such as Ar-Rahmân and Ar-Rahîm, or Al-Ghaffâr, Al-Ghafûr and Al-'Afuww
- The reflections on Al-Awwal, Al-Âkhir, Az-Zâhir and Al-Bâtin start from the Prophet's ﷺ du'a in Sahih Muslim 2713a. The one on Al-Bâtin keeps that the believers will see their Lord in the Hereafter (75:22-23, Sahih al-Bukhari 7437)
- The transliteration follows one system, with a circumflex on the long vowels
- The Arabic of nine names follows the spelling of the mushaf: As-Salâm, Al-Khâliq, Al-Ghaffâr, Al-Wâsi', Al-Wâhid, Az-Zâhir, Ar-Ra'ûf, Mâlikul-Mulk and Al-Wârith
- Search drops alif letters, so a plain-spelling query such as the one for As-Salâm still finds the Uthmani spelling of the name
- Search finds a name in the spellings people know, such as Ar-Raheem and Adh-Dhahir

### Removed

- The grid of 99 stars, the drawn icons and the fonts from Google
- The play button and the speech synthesis behind it. Device voices vary, and the pronunciation of a Name cannot be checked against a recitation there, so the button could teach a wrong pronunciation

## [2.1.0] - 2026-10-09

### Added

- A name of the day panel at the top of Browse, with a button to study it and one to hide it until tomorrow
- A checkbox in Study to mark a name as learned
- A grid of 99 eight-point stars in Progress, one per name, filled when learned; each opens that name in Study
- Inline SVG icons drawn for the app: an eight-point star for favorites, a speaker, a crescent and sun for the theme, and a check for learned names
- Quiz feedback in words: the result of each answer is shown as text and announced to screen readers, not shown by colour alone
- A Sources section in the README naming the list the app follows

### Changed

- Search ignores harakat, alif forms, accents, case, spaces, hyphens and apostrophes
- The quiz keeps its place and answers when you switch views or languages, and never shows two options with the same meaning
- Opening a name in Study no longer marks it as learned
- Favoriting a name updates only that card instead of rebuilding the grid
- Progress shows one summary line instead of four stat tiles
- Name cards sit in two columns on tablets instead of one
- Colour tokens are named by role and the light theme meets WCAG AA contrast for all text
- Transliterations use the real Cormorant Garamond italic instead of a slanted roman
- Section tabs fit on small phones, use sentence case and mark the active section with `aria-current`
- Every label, including screen reader labels, follows the selected language
- The theme follows the operating system before any script runs, and the 404 page shares the main stylesheet
- Asset URLs carry `?v=3` so browsers that kept long-cached copies fetch the new files
- The 10:25 quote on the 404 page and the 59:24 quote in the README use Saheeh International, named
- The score message writes "ma sha'a Allah" as separate words

### Fixed

- The daily name no longer jumps at the new year or repeats after a daylight-saving change
- The study buttons no longer stack unevenly on small phones
- The skip link is visible when focused
- Arabic in the study card and the daily name carries `lang="ar"`
- Focus no longer drops to the page after answering a question or reaching the first or last name

### Removed

- The daily-name modal and its overlay
- The year-long `immutable` cache rules for `styles.css`, `script.js` and `names.js`
- Card entrance animations and the coloured side borders on cards
- Emoji controls
- Unused code: the ResponsiveVoice fallback, the Arabic lookup map, window globals, unused translation keys and styles

## [2.0.0] - 2026-04-29

This release is a full visual rebuild and a security pass. The architecture (vanilla HTML / CSS / JS, zero dependencies, no build step) is preserved. The 99 names data in `names.js` is unchanged.

### Added

- Manuscript-illumination design system: deep navy and parchment palettes, restrained gold accents, eight-point star (khatim Sulaymani) as the recurring motif
- Cormorant Garamond (display) and Plus Jakarta Sans (body) added to the typography stack alongside Amiri (Arabic)
- Strict Content-Security-Policy via `vercel.json` with `script-src 'self'` and no inline script
- `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`, and `Cross-Origin-Resource-Policy` response headers
- Inline SVG favicon
- `aria-selected` updates on tab change
- `role="dialog"`, `aria-modal`, focus restoration, and Escape-to-close on the daily-name modal
- `aria-label` on search bar, theme toggle, modal close, and quiz progress bar
- Skip-to-content link
- `prefers-reduced-motion` collapses transitions and animations to 1 ms
- `prefers-color-scheme` respected as the initial theme when nothing is stored
- Public documentation: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `docs/ARCHITECTURE.md`
- Screenshots at 375, 768, and 1440 widths in both themes under `docs/screenshots/`

### Changed

- All `innerHTML` writes in `script.js` replaced with `createElement` plus `textContent` and `replaceChildren`
- View switching now uses class-based show/hide (`is-active`) instead of inline `display` styles, enabling page-fade transitions
- Card grid uses staggered fade-in via `nth-child` animation delays
- RTL support uses logical CSS properties throughout (`margin-inline-*`, `inset-inline-*`, `border-inline-*`)
- Search input is now `type="search"` with explicit `aria-label`
- 404 page redesigned to match the new visual identity
- 404 page now uses pure `prefers-color-scheme` CSS theming, removing the inline theme-toggle script
- `.gitignore` extended to cover local tooling artifacts

### Fixed

- `loadProgress` no longer crashes on tampered or malformed `localStorage` values; reads now go through a guarded `readProgress` with per-field shape validation
- All `localStorage` writes are wrapped in try/catch to handle private mode and quota errors silently
- Modal close no longer leaves focus on a button that is then hidden behind `aria-hidden="true"`; focus is moved before the attribute is set
- RTL physical-property gaps fixed for the study favorite button, modal close, and toast notification

### Removed

- The decorative `.pattern-bg` element (the pattern is now a body backdrop in CSS)
- The unused `playName` window export and its dead wrapper around `playNameAudio`
- Console logging from production paths
- The redundant second `<script>` tag for `names.js` in `index.html`
- Per-element focus overrides scattered through `styles.css` in favor of a single `:focus-visible` rule

### Security

- Added Content-Security-Policy and HSTS headers
- Added shape validation to all `localStorage` reads

## [1.0.0]

Initial release. Single-page learning tool for the 99 Names of Allah with Browse, Study, Quiz, and Progress views; English, Arabic, and French; light and dark themes; Web Speech API for Arabic pronunciation; localStorage for progress.
