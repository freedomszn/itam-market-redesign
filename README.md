# Itam Market Redesign

Redesign preview for Itam Market, which tracks when the next Itam market day is. The live site remains itammarket.vercel.app; this repo is the redesign working copy. If the redesign is approved, it swaps into the real frontend.

## Opener

The next market date held still and huge in the centre. The market days after it revolve slowly around it, each one a small market photo with its date. Eight revolve on desktop, six on phones. Today's date does not appear in the hero. The ring pauses on hover, touch and focus, and stays still for reduced motion.

## Design system

- Fonts: Inter for display, body and metadata; Instrument Serif Italic for tiny counters and indices.
- Colour: warm paper background, black ink, deep market green as the single accent, grey only for metadata. Minimal means avoid repetition, colour included.
- Logo: icon only, black in header, white in footer, from the original repo public/favicon.png, shape untouched.
- No cards, no pill buttons, no shadows, no gradients, no emoji.

## Date logic

Market day rotates every 8 days and skips Sundays, shifting to Monday. Dates and countdown calculate live, including a market-is-today state. Opens 8:00 AM.

## Deploy

Cloudflare Pages deploys from this GitHub repo. Push to main and the preview updates. No manual upload.

## Notes for corrections

Writing and content corrections are welcome here. Keep claims truthful: Itam Market tracks the next Itam market day only. Do not invent location, trader names, prices or user counts.
