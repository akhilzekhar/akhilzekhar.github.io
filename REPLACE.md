---
created: 2026-08-14 19:40
machine: LAPTOP
kind: note
---

# What to replace before any of this goes live

Every design in `site/` is built on invented material. The owner confirmed on
2026-08-14 that he has no photos, no project list and no written bio yet, so the
content was authored at full fidelity purely so the designs could be judged.
**Nothing below is a claim about Akhil Sekhar, and none of it may ship as-is.**

All of it lives in one file: `site/src/content.ts`. Change it there and every
one of the eleven homepages updates at once.

## Must be replaced

| Item | Where | Currently says |
|---|---|---|
| Email address | `content.ts` → `EMAIL` | `hello@akhilsekhar.com` — invented |
| Four projects | `content.ts` → `WORK` | Exhibition hall / Ministry summit / Retail launch / Broadcast studio refit — all invented, with invented venues, cities, years and figures |
| Cabinet and area figures | `content.ts` → `WORK[].figure`, `.second` | 240 cabinets, 38.4 m², 96 cabinets, 4-machine blend, 2 racks — all invented |
| Capability table | `SpecSheet.tsx` | "Largest wall run 240 cabinets", "Blend experience 4-machine" — invented |
| Register allocation figure | `CabinetGrid.tsx` | "16 of 48 cabinets committed" — invented, marked on the page |
| Slate metadata | `Slate.tsx` | Roll A014, Take 04 — invented |
| Load figures | `LoadChart.tsx` | "WLL 1000 kg · SF 8:1", "Heaviest run 240 cabinets" — invented |
| Throw figures | `Optics.tsx` | "throw 1.8 : 1 · 18 000 lm" — invented |
| Stock labels | `WarehouseShelf.tsx` | AS-LED-240, AS-PROJ-04, AS-RACK-02 and their locations — invented |
| Pixel map | `PixelMap.tsx` | "Map rev 04 · 3 ports · 72 tiles" — invented |

## Needs a decision, not just a value

- **Client names.** Pioneer Events, FIFA HQ, Ministry of Sport and every other
  real client are **not approved** for a public site. The owner said to ask per
  project. Until he does, the work section must stay generic.
- **The Arabic in `Wayfinding.tsx`** (`مهندس فيديو — الرياض`, `أخيل سيكار`) is
  unverified. A native speaker confirms it before that design could ship.
- **Bilingual or not.** Undecided. Only the Wayfinding design assumes it.
- **Deploy target.** Undecided. The live one-page site is still served from this
  repo's root `index.html`; the rebuild sits in `site/` and does not touch it.
- **The contact form has no back end.** It validates and then says plainly that
  nothing was sent. It needs a mail route before launch.

## Assets that do not exist yet

No photographs of any kind. Every design was deliberately built to work without
photography, so real images are an upgrade path rather than a blocker — but a
photo-led direction was never offered, because there are no photos to lead with.
