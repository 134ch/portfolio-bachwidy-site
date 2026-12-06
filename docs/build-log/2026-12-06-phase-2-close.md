---
title: "6 Dec 2026: Writing index, services, contact and page links close Phase 2"
sidebar_label: "6 Dec 2026: Phase 2 close"
sidebar_position: 0.5
---

## Goal

Close Phase 2 by adding the 3 missing reader pages (one list of all writing and sites, Services, and Contact) and by fixing a problem Bach noticed: most pages had almost no links to each other.

## What was done

1. Collected every published LinkedIn article from the **Articles** tab of Bach's LinkedIn profile. It showed 6 articles. The Articles index on this site listed 5; the missing one is the 9 Mar 2025 essay on Nicolas Cole. Dates were read from each article page.
2. Listed every subdomain of `bachwidy.site` from the Cloudflare DNS records, then opened each one in a browser to see what it is. Certificate transparency logs did not help, because the domain uses one wildcard certificate.
3. Wrote [All writing and sites](../writing-and-sites.md): 6 LinkedIn articles, 1 on-site article, 3 Indonesian industrial articles, 7 public sites, 1 sample outside `bachwidy.site`, and profile links. Each LinkedIn article that has a page on this site links to it.
4. Wrote [Services](../services.md) from the offer on `workwith.bachwidy.site` and the free options on `bachwidy.site`, with an as-of date on every price, and [Contact](../contact.md) with one route per kind of request.
5. Cut the LinkedIn table from the [Articles](../articles/index.md) index, so the list lives in one place.
6. Wrote `scripts/check-page-links.mjs`. Its first run found that 22 of 37 pages linked to 0 or 1 other page. Added a **Related pages** section to those 22 pages and to the 3 new ones, until every page linked to at least 2 others and had at least 1 inbound link.
7. Added the check to the **Build site** job as `npm run check:page-links`, wrote the rule into the [style guide](../about-this-build/style-guide.md) and the [how-to guide for local checks](../guides/run-docs-checks-locally.md), and recorded the decision in [ADR-0008](../adr/0008-writing-index-and-page-links.md).
8. Moved the new pages into the sidebar order, added `_category_.json` files for Decision records and Build log so their place is explicit, and changed the navbar to About, Writing and sites, Case studies, Research, Services and Contact.
9. Updated [Start here](../intro.md), the [documentation plan](../about-this-build/docs-plan.md), the [content inventory](../about-this-build/content-inventory.md) and the [information architecture](../about-this-build/information-architecture.md).

## Commands

```bash
node scripts/check-page-links.mjs
npm run build
npx tsc
npx markdownlint-cli2
vale sync && vale docs README.md CONTRIBUTING.md
lychee --config lychee.toml --no-progress 'docs/**/*.md' README.md CONTRIBUTING.md
```

## Decisions

- One page lists all published writing and sites ([ADR-0008](../adr/0008-writing-index-and-page-links.md)).
- Every page links to at least 2 pages and is linked from 1, checked in the build job, so branch protection still requires the same 4 checks.
- Two subdomains are left off the public list until Bach decides: one holds a private proposal for a client, and one presents a real local business without saying it is a sample.
- Subdomains used only for email delivery, link tracking or file hosting are left off, because a reader can't do anything with them.
- Phase 2 is closed. The case studies that still need source material move to the backlog in the content inventory.

## Problems

- The page link script first counted links inside the template code snippets. Fenced code blocks are now stripped before counting, so a snippet can't satisfy the rule.
- The first local build failed on a link from ADR-0008 to this entry, because the entry did not exist yet. That is the broken-link check doing its job.
- After the entry was written, the build still reported the same broken link. The Docusaurus cache under `.docusaurus/` was stale; `npx docusaurus clear` fixed it.
- lychee could not reach any external site from the build workspace, whose network only allows package registries. All external links were opened in a browser during the session, and the lychee job in GitHub Actions is the record for this change.

## Result

Local run, 6 Dec 2026:

- `node scripts/check-page-links.mjs` passed: 42 pages, each linking to at least 2 others with at least 1 inbound link.
- `npm run build` and `npx tsc` passed.
- `npx markdownlint-cli2` passed with 0 issues in 44 files.
- Vale passed with 0 errors. One spelling error (`unrequested`) was fixed by rewording.
- lychee runs in the pull request checks.

## Next

- Bach reviews the 2 subdomains left off the list, the Services wording and the new navbar.
- Phase 3: plan the read-only API that serves the Markdown content as JSON, starting with a decision record on the data format and the endpoints.
