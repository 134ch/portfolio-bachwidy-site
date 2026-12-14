---
title: "14 Dec 2026: SimQuote project page and 3D stack decision"
sidebar_label: "14 Dec 2026: SimQuote page"
sidebar_position: 0.0005
---

## Goal

Define a Seed-focused product direction for `simquote.co.uk` from the reusable edge-sandbox mechanics in `134ch/emdash-preview`, verify whether [`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta) can support realistic non-blocky 3D worlds, and establish a dedicated [SimQuote](../simquote.md) decision page on this portfolio without disturbing `134ch/emdash-preview` before 18 Dec 2026.

## What was done

1. Audited `134ch/emdash-preview` to separate client-owned RFQ material from reusable infrastructure: per-visitor SQLite Durable Object sandboxes (`PLAYGROUND_DB`), 4-phase setup chunking, on-page block editing (`inline-edit.js`), and the 9-chapter guided tour (`tour.js`).
2. Evaluated 7 candidate startup directions across pricing simulation, documentation verification, agentic citation, synthetic buyer testing, and customer story simulation, selecting **Simulated World from your customer Quotes** on `simquote.co.uk` with a show-first, invite-only Cohort 1 launch.
3. Inspected [`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta) and sibling repositories on GitHub via `gh` to check geometry quality, WebAssembly support, and open-source licenses.
4. Created [`docs/simquote.md`](../simquote.md) to hold the two-stage Seed architecture, the realistic 3D rendering stack, the 5-section invite-only page plan, the 3 initial showcase worlds, and the ongoing decision table.
5. Recorded the repository separation, two-stage cost structure, and `GPL-3.0-or-later` server-side asset boundary in [ADR-0014](../adr/0014-simquote-direction-and-3d-boundary.md), and linked the new page from [Start here](../intro.md) and [Information architecture](../about-this-build/information-architecture.md).

## Findings

- `sculta` (`sculta-3d`) produces smooth beveled, subdivided, and UV-unwrapped `.glb` solids rather than blocky voxel meshes, and runs in ~0.8 MB of WASM. However, its scalar PBR material values look like plain CAD models unless paired with real texture maps and environment lighting.
- Pairing `sculta` `.glb` meshes with [`wrong-nebula/hypbr`](https://github.com/wrong-nebula/hypbr) (`MIT`, 500 photogrammetry-calibrated PBR materials with wear and dirt controls), [`wrong-nebula/bonedry`](https://github.com/wrong-nebula/bonedry) (`MIT`, rigid motion tracks), and Three.js AgX/HDRI rendering delivers realistic 3D scenes in the browser at near-zero Cloudflare R2 hosting cost.
- `sculta` uses `GPL-3.0-or-later`. Running `sculta` only at build time or inside an isolated server compiler that outputs `.glb` files keeps the proprietary `<sim-quote>` client viewer clean for Seed IP diligence.
- `134ch/emdash-preview` is private and stays live until 18 Dec 2026, so SimQuote will use a separate repository.

## Result

The Docusaurus build, TypeScript check, internal page link check, API data generation, markdownlint, and Vale checks were run locally against the new pages before opening the pull request.

## Next

- Create the separate SimQuote repository from the generic Astro, EmDash, and Durable Object sandbox foundation with zero prior client assets.
- Compile the 3 realistic showcase `.glb` and WebP worlds (**Before** and **After** states) and ship the invite-only `simquote.co.uk` showcase and Cohort 1 application form.

## Related pages

- [SimQuote](../simquote.md): the specification, showcase world table, and decision log added in this session.
- [ADR-0014](../adr/0014-simquote-direction-and-3d-boundary.md): the repository and 3D licensing boundary record.
- [Build log](./index.md): all work sessions in reverse chronological order.
