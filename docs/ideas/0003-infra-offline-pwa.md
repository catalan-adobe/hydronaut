# 0003 — Ship the dashboard as an installable offline PWA

| Field | Value |
| --- | --- |
| Type | `infra` |
| Status | proposed |
| Effort | S–M |
| Impact | Medium |
| Depends on | 0002 |
| Enables | 0014 |

## Problem

The dashboard only runs via `npm run dev` on a laptop. But the moment you actually
want it is **standing at the reservoir in the kitchen** with a phone or tablet, hands
wet, wanting to check "what pH is the mint bac again?" — offline, one tap.

## Proposal

Make the reference dashboard an installable, offline-first Progressive Web App and host
it somewhere free, so it lives on the home screen of David's phone/tablet.

## Why it fits Hydronaut

Kitchen/greenhouse tools are used away from the dev machine. An installed PWA with the
herb + reservoir + parameter data cached offline turns the dashboard from a demo into a
daily-use reference. Also the natural home for future tools (0004, 0005, 0007).

## MVP scope

- Add a web app manifest (name, icons, theme color — the existing green palette).
- Service worker that caches the app shell + `data/*.json` for full offline use.
- Deploy to GitHub Pages or Netlify (static, free); document the URL in the README.
- Verify "Add to Home Screen" on iOS/Android and a Lighthouse PWA pass.

## Out of scope

- Any server, login, or sync — it's a static, single-user reference.
- Push notifications (reminders belong to the tracker idea 0007).

## Technical sketch

- If on Vite: `vite-plugin-pwa` handles manifest + service worker + precache.
- If staying on Parcel: Parcel's PWA/service-worker support or a hand-rolled SW.
- Responsive layout pass so cards read well on a phone in portrait.

## Open questions

- Public GitHub Pages URL vs a private/unlisted host? (Data isn't sensitive, but it's
  personal — confirm David is fine with a public URL, or use an obscure Netlify subdomain.)

## References

- Lighthouse audits: local skill `~/.agents/skills/src/SKILL.md` (lighthouse)
- Manifest/SW patterns: <https://web.dev/articles/pwa-checklist>
