---
title: SimQuote
sidebar_position: 3.5
description: Product specification, realistic 3D architecture, Seed milestones, and decision log for SimQuote.
---

SimQuote (`simquote.co.uk`) turns verified written or spoken customer quotes into interactive, realistic 3D simulated worlds that buyers can explore on any web page. This page records the product specification, two-stage Seed architecture, 3D licensing boundary, initial showcase worlds, and active decision log as of 14 Dec 2026.

## Product summary

Most business-to-business (B2B) customers refuse to record video testimonials on camera, while website visitors scroll past plain text quote cards. SimQuote keeps the customer's words 100% real and simulates the environment, bottleneck, and measurable result inside a browser-ready 3D world.

The launch page opens with the headline **Simulated World from your customer Quotes** and runs as an invite-only application before full self-serve access opens. Visitors test live simulated worlds first, inspect an interactive studio preview, and submit one real customer quote when applying for Cohort 1 access.

> [!IMPORTANT]
> The generic edge sandbox, inline block editor, and guided tour mechanics originate from the private `134ch/emdash-preview` build. That repository stays untouched and live until 18 Dec 2026, so SimQuote starts in a separate repository with all prior client text, branding, and photos removed.

## Two-stage architecture

SimQuote separates pre-Seed validation costs from the post-Seed multi-tenant application so anonymous showcase traffic never triggers cloud graphics processing unit (GPU) bills.

| Stage | Primary goal | Runtime architecture | Expected unit cost |
| --- | --- | --- | --- |
| Pre-Seed (show-first, invite-only) | Prove buyer demand, qualify Cohort 1 applicants, and close initial paid design partners | Pre-compiled binary glTF (`.glb`) scenes and WebP textures cached on Cloudflare R2, rendered at 60 frames per second on the visitor's browser GPU with Three.js, plus isolated SQLite Durable Object (`PLAYGROUND_DB`) studio previews | Near £0 to £5 a month on Cloudflare Workers and R2 (as of 14 Dec 2026) |
| Seed (full web application) | Deliver a multi-tenant Quote-to-World Studio and `<sim-quote>` embed platform | Automated agentic compiler that parses verified text or cleaned voice quotes into a structured world graph, compiles custom 3D scenes and camera paths into R2, and records spatial buyer engagement analytics | Software-as-a-service (SaaS) gross margin above 80% because each compiled world streams from content delivery network (CDN) cache |

## Realistic 3D stack and license boundary

SimQuote avoids blocky low-polygon geometry and avoids synthetic talking-head avatars that imitate real customers. Instead, the compiler pairs smooth procedural solids with photogrammetry-calibrated physically based rendering (PBR) materials and filmic browser lighting.

```mermaid
flowchart LR
    quote["Verified customer quote<br/>(text or cleaned voice)"] --> graph["World graph compiler<br/>(Before state, intervention, After state)"]
    subgraph backend ["Isolated build or server compiler"]
        direction TB
        sculta["Sculta (GPL-3.0)<br/>Smooth beveled .glb geometry + UVs"]
        hypbr["Hypbr (MIT)<br/>Calibrated PBR WebP maps + weathering"]
        motion["BoneDry (MIT) / Potemkin3D (Apache-2.0)<br/>Kinematic tracks + painted backdrops"]
    end
    graph --> backend
    backend --> r2["Cloudflare R2 CDN<br/>Static .glb + WebP assets"]
    r2 --> viewer["Proprietary <sim-quote> player<br/>Three.js PBR + HDRI + AgX tone mapping"]
```

Each engine in the 3D pipeline has an explicit technical role and license rule, verified on GitHub on 14 Dec 2026:

| Component | Source and license (as of 14 Dec 2026) | Role in SimQuote | Boundary rule |
| --- | --- | --- | --- |
| Geometry kernel | [Sculta on GitHub](https://github.com/wrong-nebula/sculta), `GPL-3.0-or-later` | Generates watertight, beveled, subdivided, and UV-unwrapped `.glb` rooms, equipment, and hero objects | Runs only at build time or inside an isolated server compiler; never bundled in client JavaScript or browser WebAssembly (WASM) |
| Surface materials | [Hypbr on GitHub](https://github.com/wrong-nebula/hypbr), `MIT` | Supplies 500 seamless PBR material sets calibrated against 449 photogrammetry scans, with wear, dirt, and rust controls for **Before** versus **After** states | Safe for both server compilation and client-side [Three.js](https://threejs.org/) shaders |
| Kinematic motion | [BoneDry on GitHub](https://github.com/wrong-nebula/bonedry), `MIT` | Bakes rigid mechanical and object animation tracks into `.glb` scenes | Safe for server compilation and exported animation clips |
| Painted backdrops | [Potemkin3D on GitHub](https://github.com/wrong-nebula/potemkin3D), `Apache-2.0` | Generates view-projected 3D walkthrough environments exported as KTX2 `.glb` when a quote describes an organic room or outdoor site | Safe for server compilation and standard `.glb` delivery |
| Web CMS and sandbox | [EmDash CMS](https://emdashcms.com/) on Astro and Cloudflare Workers | Serves the marketing blocks, per-visitor Durable Object studio preview, guided tour, inline editor, and invite application form | Runs on Cloudflare Workers with D1, R2, and SQLite Durable Objects |
| Client viewport | [Three.js](https://threejs.org/), `MIT` | Renders scenes on the visitor's GPU with high dynamic range image (HDRI) lighting, AgX filmic tone mapping, and contact shadows | Ships in the proprietary `<sim-quote>` web embed |

## Initial invite-only page structure

The show-first launch on `simquote.co.uk` demonstrates the application workflow in 5 sections before opening self-serve account creation:

1. **Hero stage**: Sets the **Invite-only early access** badge, the headline **Simulated World from your customer Quotes**, and an interactive viewport that expands a flat text quote card into a 60fps 3D world with a **Before** and **After** state toggle.
2. **Three interactive showcase worlds**: Lets visitors orbit, scrub camera keyframes, and toggle **Before** and **After** across 3 distinct B2B customer quotes.
3. **How the application works**: Shows the 3-step loop from verified customer quote input, through world direction in Studio, to `<sim-quote>` web embed and social reel export.
4. **Live Studio sandbox (`/demo`)**: Uses a per-visitor `PLAYGROUND_DB` Durable Object, guided tour, and inline page editor so visitors and Seed investors can edit quote text, switch camera presets, and preview publishing without signing up.
5. **Cohort 1 invitation form (`#invite`)**: Collects work email, company website, primary conversion surface, and 1 real customer quote that the applicant wants turned into a simulated world.

## Showcase worlds planned for Cohort 1

The initial showcase covers 3 B2B verticals so visiting founders and marketing leads can test realistic hard-surface, operational, and commercial scenes:

| Showcase world | Source quote scenario | **Before** world state (weathered / bottleneck) | **After** world state (resolved / verified metric) |
| --- | --- | --- | --- |
| 1. Grid and data-center operations | An electrical operations lead describes cutting overnight substation false alarms from 400 alerts to a 6-minute storm clearance | Dim control room desk with stacked alarm panels, worn concrete and cable trays (`hypbr` aged preset), and pulsing red fault beacons | Calm AgX-lit monitoring bay with cleared breaker status, organized busbar telemetry, and the anchored `6 min clearance` proof node |
| 2. B2B SaaS revenue and ops workflow | A Head of Operations describes replacing 14 Monday reconciliation spreadsheets across 3 offices with a 4-minute automated close | Cluttered multi-monitor workstation with fragmented ledger slabs, warning tags, and stalled handoff queues | Clean glass-and-brushed-aluminum studio desk (`sculta` beveled assembly + `hypbr` calibrated metal and oak) showing synchronized pipeline flow and `4 min close` |
| 3. Commercial logistics and warehouse fulfillment | A fulfillment director describes eliminating mis-picked pallet dispatches and cutting loading-bay turnaround from 90 minutes to 22 minutes | Congested loading bay with mismatched crate stacks, worn floor markings, and queued bay doors | Ordered pallet lanes, active kinematic gate and conveyor motion (`bonedry` rigid clip), and `22 min turnaround` spatial callout |

## Decision log

Every architectural, licensing, and go-to-market choice for SimQuote is recorded below and linked to its full decision record where applicable.

| Date | Decision | Rationale | Record |
| --- | --- | --- | --- |
| 14 Dec 2026 | Keep `134ch/emdash-preview` untouched until 18 Dec 2026 and build SimQuote in a separate repository | Protects the live UK community preview through its review window and ensures clean removal of all third-party client content | [ADR-0014](./adr/0014-simquote-direction-and-3d-boundary.md) |
| 14 Dec 2026 | Position `simquote.co.uk` around **Simulated World from your customer Quotes** with an invite-only Cohort 1 application | Solves low video-testimonial participation without fake AI human avatars, while qualifying high-intent B2B design partners toward a Seed round | [ADR-0014](./adr/0014-simquote-direction-and-3d-boundary.md) |
| 14 Dec 2026 | Run pre-Seed worlds on client WebGL and static R2 assets before opening cloud compilation | Keeps showcase hosting near £0 a month under traffic spikes while proving the interactive application model | [ADR-0014](./adr/0014-simquote-direction-and-3d-boundary.md) |
| 14 Dec 2026 | Pair server-side `sculta` `.glb` compilation with `hypbr` MIT PBR materials and Three.js AgX/HDRI lighting | Delivers realistic non-blocky 3D surfaces and keeps `GPL-3.0-or-later` code completely out of the proprietary client embed | [ADR-0014](./adr/0014-simquote-direction-and-3d-boundary.md) |

## Related pages

- [ADR-0014: SimQuote architecture](./adr/0014-simquote-direction-and-3d-boundary.md): the full options analysis and licensing boundary for SimQuote.
- [Build log, 14 Dec 2026](./build-log/2026-12-14-simquote-project-page.md): the session that established the SimQuote specification.
- [All writing and sites](./writing-and-sites.md): earlier interactive web demos and published work by Bach Widy.
- [About](./about.md): the engineering and B2B technical writing background behind the project.
