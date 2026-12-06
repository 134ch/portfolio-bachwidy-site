---
title: "30 Nov 2026: Branch protection closes Phase 1"
sidebar_label: "30 Nov 2026: Phase 1 closed"
sidebar_position: 2
---

## Goal

Make `main` accept only pull requests that pass the four checks. Until now the checks ran on every pull request, but nothing stopped a merge with a failing check or a direct push to `main`. This was the last open item of Phase 1.

## What was done

1. Tried to set the rule through the GitHub REST API (`PUT /repos/{owner}/{repo}/branches/main/protection`). The request was refused: the environment this site is built in may read repository settings through the API but not change them.
2. Set the rule in the GitHub settings page instead (Settings, Branches, Add rule) with these options for `main`:
    - Require a pull request before merging, with no required approvals. The site has one author, and a required approval would block every merge.
    - Require four status checks to pass: Build site, Markdown lint, Prose style (Vale) and External links (lychee).
    - Require branches to be up to date before merging.
    - Require conversation resolution before merging.
    - Require linear history, which matches the squash merges used so far.
    - Do not allow bypassing the settings, so the rule applies to the repository owner too.
    - Force pushes and branch deletion stay blocked.
3. GitHub asked to confirm access before saving the rule. Bach confirmed it with GitHub Mobile.
4. Read the rule back through the API to check that every option was saved.
5. Ran a review of the documentation plan, as the plan asks at the end of each phase.

## Decisions

- The Cloudflare preview build is not a required check. It reports from outside GitHub Actions, and an outage on Cloudflare's side would block every merge. Its result still shows on each pull request.
- No required approvals. A second reviewer can be added later by changing one setting.

## Result

- The API reads back the four required checks, `strict: true` for up-to-date branches, `enforce_admins: true`, linear history and conversation resolution on, and force pushes and deletions off.
- This entry was merged through the protected branch, as the first pull request under the new rule.
- Review of the plan: the Research section arrived on 30 Nov 2026 and was missing from the planned structure, so it was added. The constraint "The repository starts private" was out of date and now says the repository is public.
- `CONTRIBUTING.md` now says what the rule enforces.

![GitHub settings page showing the message "Branch protection rule created" and one rule for the main branch](./img/2026-11-30-branch-protection-rule.png)

## Next

Phase 1 is done. Before Phase 2, plan the site's content: which case studies come first, and whether a services page is needed at launch.

## Related pages

- [Phase 1 CI checks](./2026-11-27-phase-1-ci-checks.md): the checks that branch protection now requires.
- [ADR-0007](../adr/0007-phase-2-information-architecture.md): the first Phase 2 decision.
- [Phase 2 Content MVP](./2026-12-03-phase-2-content-mvp.md): the next phase.
