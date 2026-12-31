# Itam Market Redesign

Redesign preview for Itam Market, which tracks when the next Itam market day is. The live site remains itammarket.vercel.app; this repo is the redesign working copy. If the redesign is approved, it swaps into the real frontend.

## Stack

React + TypeScript (strict) with Vite. Components live in `src/components/`, typed date logic in `src/lib/marketDays.ts` with unit tests in `src/lib/marketDays.test.ts`. Images live in `public/images/`, the logo is `public/favicon.png`.

```bash
npm install
npm run dev      # local development
npm test         # vitest unit tests for the date logic
npm run build    # typecheck + production build into dist/
npm run preview  # serve the production build locally
```

## Opener

The next market date held still and huge in the centre, labelled "Next Market day". The market days after it revolve slowly around it, each one a small market photo with its date. Eight revolve on desktop, six on phones. Today's date does not appear in the hero. The ring pauses on hover, touch and focus, and stays still for reduced motion.

## Design system

- Fonts: Inter for display, body and metadata; Instrument Serif Italic for tiny counters and indices.
- Colour: warm paper background, black ink, deep market green as the single accent, grey only for metadata. Minimal means avoid repetition, colour included.
- Logo: icon only, deep market green in the header and favicon, warm cream in the black footer, from the original repo mark, shape untouched.
- No cards, no pill buttons, no shadows, no gradients, no emoji.

## Date logic

Market day rotates every 8 days, anchored on Tuesday 5 January 2027. It does not hold on Sundays: a Sunday landing shifts that market to Monday, but the original rotation continues independently, so Monday can appear twice in the sequence. Dates and countdown calculate live in Africa/Lagos time, including a market-is-today state. Opens 8:00 AM.

## Deploy

Cloudflare Pages deploys from this GitHub repo. Settings: framework preset None (or Vite), build command `npm run build`, build output directory `dist`, production branch `main`. Push to main and the preview updates. No manual upload.

## Notes for corrections

Writing and content corrections are welcome here. Keep claims truthful: Itam Market tracks the next Itam market day only. Do not invent location, trader names, prices or user counts.
