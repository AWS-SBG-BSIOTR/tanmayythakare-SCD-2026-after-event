# SCD-2026-after-event

Minimal after-event landing page for the QR printed on **AWS Student Community Day 2026 · Pune** thank-you cards and notebooks, hosted by **AWS Student Builder Group at JSPM BSIOTR**.

## What it includes

- Event Photos (Google Drive — currently marked **Coming soon**; update after 27 Dec 2026)
- Official Website (`https://awsscdpune2026.in`)
- Social links (Instagram, LinkedIn, WhatsApp Channel, Meetup, YouTube, Gmail click-to-copy)
- Light / Dark theme toggle persisted in `localStorage`

## Tech stack

Pure static HTML, CSS, and vanilla JavaScript — zero build step, zero runtime dependencies.

## Flipping Event Photos live after 27 Dec 2026

1. Upload event photos to the Google Drive folder and confirm sharing is set to **Anyone with the link → Viewer**.
2. In `index.html`, replace `"Coming soon"` with `"Open Event Photos"` / `"Open"` (two comments mark the exact lines).
3. Commit and push to `main` — Vercel redeploys automatically.

## Deploying on Vercel

- Framework Preset: `Other`
- Root Directory: `./`
- Build Command: *(empty)*
- Output Directory: `.`
