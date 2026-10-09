# Architecture

This document describes how Asmaa is organized, why it is built as a vanilla web app, and how the major pieces fit together. Read this before making non-trivial contributions.

## Goals

- Treat the data as sacred, the runtime as small, and the design as scholarly.
- Boot fast on a slow connection, run on a slow device, and stay legible to anyone reading the source.
- Keep zero dependencies. No build step, no transpiler, no bundler.

## Why vanilla JavaScript

The data set is fixed at 99 entries. The interactive surface is four small views, three languages and two themes. There is no backend, no real-time data, and no complex state graph that would make a framework pay back its weight.

Vanilla code keeps the app to three small files (HTML, CSS, JS) plus the data module. There is nothing to install, nothing to wait for at startup, no version drift on a dependency tree, and no surprise bytes shipped to users. The whole app fits in a single sitting for a new contributor.

This is a deliberate constraint, not a default. Changes that introduce a runtime dependency or a build step will not be merged.

## File map

| File | Role |
| --- | --- |
| `index.html` | Page shell, the icon sprite, view containers, Google Fonts, single script tag |
| `styles.css` | Design tokens, layout, components, RTL, motion, breakpoints |
| `script.js` | State, view rendering, search, audio, persistence, accessibility |
| `names.js` | The 99 names. Religious content. Off-limits except via a verified-source PR |
| `404.html` | Not-found page; shares `styles.css` and follows the operating system's colour scheme |
| `vercel.json` | Security headers (CSP, HSTS, etc.) |
| `docs/ARCHITECTURE.md` | This file |
| `docs/screenshots/` | README screenshots |

## Module loading

`index.html` loads a single script, and `script.js` imports the data:

```html
<script src="script.js?v=3" type="module"></script>
```

```js
import { namesData } from './names.js?v=3';
```

The `?v=3` query exists because earlier releases sent these files with a year-long `immutable` cache header, so a new URL is the only way to make browsers that kept those copies fetch the current files; without that header Vercel revalidates them on every visit, and the number does not need to change again.

Browsers refuse `import` over `file://`, so any local development needs a static server. `python -m http.server 8000` is enough.

## State

A single `appState` object holds:

- `currentLang` (`'en'` | `'ar'` | `'fr'`)
- `currentView` (`'browse'` | `'study'` | `'quiz'` | `'progress'`)
- `currentTheme` (`'light'` | `'dark'`)
- `currentStudyIndex`
- `searchTerm`
- `quiz`: the current quiz, or `null` before the first one
- `progress`: learned and favorite name numbers, streak, quiz totals

There is no observer, no reactive system, and no dispatcher. Code mutates `appState` and then calls `renderView` or a focused render function explicitly.

`namesByNumber` maps a name number to its entry. `favoritesSet` and `learnedSet` mirror the two progress arrays for lookups and are rebuilt by `rebuildLookupSets()` after either array changes.

## Persistence

Four keys live in `localStorage`:

- `asmaaTheme`: `'light'` or `'dark'`
- `asmaaLanguage`: `'en'`, `'ar'`, or `'fr'`
- `asmaaProgress`: JSON-encoded progress object
- `asmaaDailyDismissed`: the `Date.toDateString()` of the day the name of the day was hidden

Every read is guarded:

- `readStorage(key)` wraps `localStorage.getItem` in try/catch (private mode, disabled storage)
- `readTheme()` and `readLanguage()` reject any value that is not in the allowed enum
- `readProgress()` parses the JSON, validates that the result is a plain object, and validates each field (arrays of integers in 1..99 for `learned` and `favorites`; finite non-negative numbers for streak, totals, and counters; string for `lastVisit`). Any field that fails validation is replaced with the typed default.

Every write goes through `writeStorage(key, value)`, which silently swallows quota and access errors. Persistence is best-effort.

## View system

The page contains four `.view-content` sections, each tagged with `data-view`. `renderView()` gives `is-active` to the one matching `appState.currentView`, runs that view's render function (`renderBrowse`, `renderStudyView`, `renderQuiz`, `renderProgress`), then calls `updateUIText()`.

Section buttons are plain buttons in a `nav`. `setActiveTab()` puts `aria-current="page"` on the active one.

### Browse

`renderBrowse()` draws the name of the day and the grid. Each card is built once by `createNameCard()`, and `updateCardState()` owns everything that changes on it (the favorite button's `aria-pressed` and label, the learned mark, the quieter learned background). Favoriting a name calls `updateCardState()` on that card only, so the grid is never rebuilt and focus stays on the button.

Search runs both the query and each field through `foldForSearch()`, which drops case, accents, harakat and Quranic marks, folds alif forms and Arabic-Indic digits, and ignores spaces, hyphens and apostrophes.

### Name of the day

`dailyNameIndex()` counts local calendar days from 1 January 1970 (through `Date.UTC` of the local date) and takes that count modulo 99, so the cycle runs on across the new year and a daylight-saving change never repeats or skips a name. "Hide until tomorrow" stores today's date in `asmaaDailyDismissed`; the panel returns the next day.

### Study

The study card shows one name. The star button toggles the favorite; the "I have learned this name" checkbox is the only thing that marks a name learned. Left and Right arrows move between names and swap in Arabic, where the next name sits to the left. Arrows are ignored while focus is in a form field or a modifier key is held.

### Quiz

`startQuiz()` picks ten names and, for each, three other names whose meanings differ from the answer and from each other in every language. Questions and options are stored as name numbers, and answers are compared by number, so switching language re-renders the same question in the new language. Leaving the Quiz view and coming back keeps the current question and its answer.

After an answer, the result is written to a polite live region and focus moves to "Next question". The next question focuses the prompt; the end of the quiz focuses the results heading.

### Progress

`renderProgress()` writes one summary line (learned, streak, quiz accuracy, quizzes), updates the grid of 99 star buttons (filled when learned, each opening that name in Study, each labelled with its number, name and state), and lists favorite names as cards. Hovering or focusing a star shows its name below the grid.

## Internationalization

`translations` is an object keyed by language code. Each language carries every UI string the app uses, including screen reader labels. `updateUIText()` runs after every render and sets visible text and `aria-label` values from the active language.

The names themselves carry per-language `meaning` and `reflection` fields inside `names.js`. They are not part of `translations`.

### Adding a new language

1. Add a new key (for example `tr`) to the `translations` object in `script.js` with every existing key translated.
2. Add a `tr` key under each `meaning` and `reflection` in every entry of `names.js`.
3. Add the new locale to the `<select id="languageSelector">` in `index.html`.
4. Update `readLanguage()` in `script.js` to permit the new code.
5. Test: switch to the new language and verify every visible string renders correctly in all four views.

Translations to or from Arabic, English, or French that touch `names.js` require verified sources per [CONTRIBUTING.md](../CONTRIBUTING.md).

## RTL

When the language changes to Arabic, `applyDirection()` sets `dir="rtl"` and `lang="ar"` on the document root.

Layout rules in `styles.css` use logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`). Physical properties (`left`, `margin-right`) are not used and will be rejected in code review. Every Arabic run carries `lang="ar"` and `dir="rtl"`; Latin transliteration carries `dir="ltr"` and `unicode-bidi: isolate` so it does not flip mid-line.

## Theme

`applyTheme()` sets `data-theme` on the `<html>` element. The dark token values appear twice in `styles.css`: under `:root[data-theme="dark"]` for a choice made in the app, and under `@media (prefers-color-scheme: dark)` for the first paint and the 404 page, which follow the operating system before any script runs. When nothing is stored, the app starts from the operating system setting.

## Icons

Icons are an inline SVG sprite at the top of `index.html`: an eight-point star (khatim) for favorites and the Progress grid, a speaker, a crescent and a sun, a check, and a cross. `icon(name)` in `script.js` creates an `<svg><use href="#icon-name">` element. Every icon draws in `currentColor` on a 20px box with a 1.5px stroke and round joins, except the star, which keeps sharp points. A pressed favorite button fills its star in the accent colour. Icon-only buttons carry a translated `aria-label`.

## Audio

Audio uses the Web Speech API: a `SpeechSynthesisUtterance` with `lang = 'ar-SA'`, using an installed Arabic voice when one is found. If speech is not available or fails, a toast says so in the active language.

iOS Safari requires a real user gesture before the speech synthesizer can speak. `initializeAudioForMobile()` runs on the first click or touchstart, primes the synthesizer with a silent zero-volume utterance, and is then locked off.

## Security

The app makes no `fetch`, `XMLHttpRequest`, or `WebSocket` calls. The only outbound requests are the Google Fonts stylesheet and font files. The CSP in `vercel.json` enforces this (`connect-src 'self'`).

The app builds DOM with `createElement` plus `textContent`. There is no template-string-to-HTML path anywhere in `script.js`. The CSP also blocks any inline `<script>`, so an injection that managed to reach the DOM as text would be neutralized. `style-src` allows inline styles because the 404 page keeps its page-specific rules in a `<style>` block.

`SECURITY.md` covers the reporting policy.

## Design system

Token values live at the top of `styles.css` and are named by role:

- Surface: `--surface` (page), `--surface-raised` (cards), `--surface-muted` (header, quiz options)
- Text: `--text`, `--text-muted`, `--text-faint`, each at least 4.5:1 on every surface in both themes
- Accent: `--accent` for ornament, focus rings and gold type of 24px and up; `--accent-text` for smaller gold text; `--accent-wash` for halos and hover fills
- Lines: `--border`, `--border-strong`
- Status: `--success`, `--danger`, with `-wash` variants
- Fonts: `--font-body` (Plus Jakarta Sans), `--font-display` (Cormorant Garamond, with Amiri as the Arabic fallback), `--font-arabic` (Amiri)
- Type scale: `--fs-xs` through `--fs-3xl` and Arabic-specific sizes
- Spacing: 8px base, 4px micro (`--space-1` to `--space-9`)
- Radius: `--r-sm`, `--r-md`, `--r-lg`, `--r-pill`
- Shadow: `--shadow-float` for the toast
- Motion: `--dur-quick`, `--dur-base`, `--dur-slow`, with `--ease-out`
- Pattern: `--pattern-url` (an inline SVG of an eight-point star, tiled at low opacity on the body)

Cards use `--r-md`; the study card and the name of the day use `--r-lg` and four gold corner brackets.

## Motion

Three durations and one easing. Hover and state changes fade colour over `--dur-quick` or `--dur-base`, the toast slides in over `--dur-base`, and the quiz progress bar eases over `--dur-slow`. Nothing waits on an entrance animation, and re-renders do not replay motion. `prefers-reduced-motion: reduce` collapses transitions to 1ms.

## Accessibility

- The site title is the page's `h1`
- A skip link that appears when focused and lands on `main`
- Section buttons with `aria-current="page"` on the active one
- Translated labels on every icon-only control, in every language
- Quiz results in words, announced through a live region, with focus moved to the next control
- A labelled native checkbox for marking a name learned
- 44px minimum touch targets, except the Progress stars on phones, which are 32px to 38px wide at 320px to 375px so that nine fit in a row
- A 2px gold `:focus-visible` outline with a soft halo on every control
- `prefers-reduced-motion` honored

## Deployment

The site is hosted on Vercel as a static deployment. `vercel.json` sets the security headers. Static files use Vercel's default caching, which revalidates on every visit. There is no Vercel function, no build command, and no ISR.
