---
title: Run the documentation checks locally
sidebar_position: 1
description: How-to guide for running the Docusaurus build, TypeScript check, markdownlint, Vale, and lychee checks locally before opening a pull request.
---

By following this guide, you run the same 4 checks locally that gate pull requests to `main` in GitHub Actions. Running them before you push catches broken links, Markdown errors, and style violations before review.

The diagram shows what happens to a pull request. Every check runs in parallel, and the merge waits for all of them.

```mermaid
flowchart LR
    pr["Pull request"] --> build["Build site<br/>Docusaurus, TypeScript,<br/>page links, API and MCP tests"]
    pr --> md["Markdown lint<br/>markdownlint"]
    pr --> vale["Prose style<br/>Vale"]
    pr --> links["External links<br/>lychee"]
    build --> gate{"All 4 pass?"}
    md --> gate
    vale --> gate
    links --> gate
    gate -- Yes --> merge["Squash merge to main,<br/>Cloudflare deploys"]
    gate -- No --> fix["Fix and push again"]
    fix --> pr
```

## Prerequisites

Install these tools in your local environment before running the checks:

- **Node.js 22:** Matches the version pinned in `.node-version`.
- **npm:** Included with Node.js for installing dependencies (`npm ci`) and running build scripts.
- **Vale:** The prose linter (`vale==3.28.1.0` in CI). Install it from the [Vale installation guide](https://vale.sh/docs/install) or with `pip install vale==3.28.1.0`.
- **lychee:** The external link checker. Install a release binary from the [lychee repository](https://github.com/lycheeverse/lychee).

If you have not installed project packages yet, run `npm ci` from the repository root first.

## 1. Build the site and check TypeScript types

Run the Docusaurus build and TypeScript compiler to verify that every page compiles and all internal links resolve. Because `onBrokenLinks` is set to `throw` in `docusaurus.config.ts`, any broken relative link fails the build.

```bash
npm run build
npx tsc
```

Then check that every page is connected to the rest of the site. The script fails if a page links to fewer than 2 other pages, or if no page links to it, and it names each page to fix.

```bash
npm run check:page-links
```

A passing run prints `Page link check passed` with the number of pages checked.

## 2. Lint Markdown syntax

Run `markdownlint-cli2` to check all Markdown files against `.markdownlint-cli2.jsonc`. This verifies formatting across `docs/**/*.md` and root `*.md` files.

```bash
npx markdownlint-cli2
```

## 3. Check prose style with Vale

Sync the Vale Microsoft package first, then run Vale once for warnings and once for errors. The first command prints warnings without failing, while the second command fails only on errors defined in `.vale.ini` and `.vale/styles/House/`.

```bash
vale sync
vale --minAlertLevel=warning --no-exit docs README.md CONTRIBUTING.md
vale --minAlertLevel=error docs README.md CONTRIBUTING.md
```

## 4. Check external links with lychee

Run `lychee` with the repository configuration to test external URLs in Markdown files. The configuration in `lychee.toml` accepts HTTP `200..=299`, `403`, `429`, and `999` responses and excludes GitHub edit and tree links on this repository.

```bash
lychee --config lychee.toml --no-progress 'docs/**/*.md' README.md CONTRIBUTING.md
```

## Troubleshooting Vale exceptions

If Vale flags a word or phrase that you are quoting intentionally, turn Vale off around those lines only and add a short comment explaining why. You can see an example of this pattern in the [style guide](../about-this-build/style-guide.md).

```markdown
<!-- vale off -->
<!-- Explain why Vale ignores this block. -->
Quoted text that triggers a rule on purpose.
<!-- vale on -->
```

> [!TIP]
> Keep `<!-- vale off -->` blocks as small as possible, or disable only the specific rule such as `<!-- vale House.ClickHere = NO -->`, so the rest of the page stays checked.

## Related pages

- [Phase 1 CI checks](../build-log/2026-11-27-phase-1-ci-checks.md): the build log entry where these checks were set up.
- [ADR-0004](../adr/0004-vale-microsoft-base.md): why Vale uses the Microsoft style as its base.
- [Style guide](../about-this-build/style-guide.md): the rules Vale enforces.
