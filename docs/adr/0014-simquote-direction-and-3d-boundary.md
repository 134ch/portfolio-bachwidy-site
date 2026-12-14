---
title: "ADR-0014: Build SimQuote in a separate repository with a server-side Sculta boundary"
sidebar_label: "ADR-0014: SimQuote architecture"
sidebar_position: 15
---

**Status:** Accepted, for Bach to review. **Date:** 14 Dec 2026. **Decided by:** Bach and Antigravity.

## Context

Bach built a bilingual preview on [EmDash CMS](https://emdashcms.com/) and Cloudflare Workers in `134ch/emdash-preview` for a UK community website request for quotation (RFQ). Alongside the site pages, that repository contains reusable engineering mechanics: per-visitor SQLite Durable Object sandboxes (`PLAYGROUND_DB`), a 4-phase setup runner that stays under Cloudflare subrequest limits, a floating guided tour with role switching, and on-page inline editing for block fields.

Because the prospective client has shown no interest, Bach decided to build an own product on `simquote.co.uk` aimed at reaching a Seed round fast, while keeping the existing preview live until 18 Dec 2026. The product, [SimQuote](../simquote.md), turns verified customer quotes into realistic 3D simulated worlds (`<sim-quote>`) under the headline **Simulated World from your customer Quotes**, starting as a show-first, invite-only showcase.

Two constraints shape the technical design:

1. Pre-Seed validation must keep cloud hosting and generation costs near zero even under high visitor traffic, while the Seed pitch must prove a defensible web application rather than a thin video-API prompt wrapper.
2. The 3D output must look realistic rather than blocky, and any open-source 3D engine used in the pipeline must pass venture capital intellectual property (IP) due diligence.

## Options considered

| Area | Option | For | Against |
| --- | --- | --- | --- |
| Repository | Reuse `134ch/emdash-preview` in place | No repository setup | Breaks the live preview before the 18 Dec 2026 cutoff and mixes prior client history with the new product |
| Repository | Start a new repository from the generic engine only | Keeps `134ch/emdash-preview` live until 18 Dec 2026 and strips all client-owned copy, logos, and photos from day 1 | Needs one clean initial setup |
| Visual medium | Call a cloud text-to-video API per visitor or talk-head avatar | Quick prototype | Synthetic talking heads break buyer trust; per-view cloud video generation burns cash and fails investor scrutiny as a thin wrapper |
| Visual medium | Raw [Sculta](https://github.com/wrong-nebula/sculta) geometry rendered directly in the browser, bundling `sculta-3d` WASM | Smooth subdivision and beveled `.glb` meshes in ~0.8 MB WASM | Scalar material colors without texture maps look like plain CAD models, and bundling `GPL-3.0-or-later` WASM in a proprietary client embed creates copyleft risk |
| Visual medium | Server-side `sculta` `.glb` geometry paired with [Hypbr](https://github.com/wrong-nebula/hypbr) (`MIT`) PBR textures, [BoneDry](https://github.com/wrong-nebula/bonedry) (`MIT`) kinematics, and [Three.js](https://threejs.org/) (`MIT`) AgX/HDRI rendering | Photogrammetry-calibrated realistic surfaces, 60fps client-GPU rendering at near £0 hosting cost, and clean license separation | Requires a server or build-time compilation step to produce `.glb` and WebP assets |

## Decision

- Keep `134ch/emdash-preview` untouched and live through 18 Dec 2026. Build SimQuote (`simquote.co.uk`) in a separate repository carrying only generic layout, sandbox, inline-editing, and tour code.
- Launch `simquote.co.uk` as an invite-only, show-first application with the headline **Simulated World from your customer Quotes**. Show 3 realistic interactive **Before** and **After** worlds plus a live `PLAYGROUND_DB` Studio preview, and gate onboarding behind a Cohort 1 invitation form that collects 1 real customer quote per applicant.
- Keep pre-Seed unit cost near zero by serving pre-compiled `.glb` meshes and 512px WebP PBR texture maps from Cloudflare R2 and rendering them on the visitor's browser GPU with Three.js (HDRI environment lighting, AgX tone mapping, and contact shadows).
- Isolate [Sculta](https://github.com/wrong-nebula/sculta) (`GPL-3.0-or-later`, verified 14 Dec 2026) only at build time or inside a separate server-side `.glb` compiler process. Never bundle `sculta-3d` inside the closed-source `<sim-quote>` client embed.
- Pair `sculta` UV-unwrapped `.glb` outputs with permissively licensed companion tools (verified 14 Dec 2026): [Hypbr](https://github.com/wrong-nebula/hypbr) (`MIT`) for calibrated PBR textures and **Before** versus **After** weathering, [BoneDry](https://github.com/wrong-nebula/bonedry) (`MIT`) for rigid motion clips, and [Potemkin3D](https://github.com/wrong-nebula/potemkin3D) (`Apache-2.0`) when a quote needs a view-painted 3D backdrop.
- Track SimQuote product specifications and ongoing decisions on a dedicated portfolio page at [`docs/simquote.md`](../simquote.md).

## Consequences

- `134ch/emdash-preview` remains stable through 18 Dec 2026 with zero risk of breaking the active preview address.
- The `<sim-quote>` browser runtime links only `MIT` and `Apache-2.0` dependencies alongside proprietary code, avoiding `GPL-3.0` copyleft contamination during Seed diligence while still using `sculta` to produce watertight `.glb` asset files.
- Anonymous traffic on `simquote.co.uk` costs pennies on Cloudflare Workers and R2, reserving paid generative compilation for accepted Cohort 1 design partners.
- Customer quotes remain verifiable human statements rather than synthetic talking-head videos, preserving commercial trust and compliance with UK advertising standards.

## Related pages

- [SimQuote](../simquote.md): the live specification, 3 showcase worlds, and ongoing decision ledger.
- [Decision records](./index.md): all architecture and product decisions recorded on this site.
- [Build log, 14 Dec 2026](../build-log/2026-12-14-simquote-project-page.md): the work session behind this decision record.
