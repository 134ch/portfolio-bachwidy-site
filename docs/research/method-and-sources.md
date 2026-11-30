---
title: Method and sources
sidebar_label: Method and sources
sidebar_position: 8
description: How the 1,003 technical writer job listings were collected and counted, what changed from the first count, the limits of the data and every source used.
---

The 1,003 listings were collected by script from public job boards in two sessions on 26 Nov 2026, and every docs tool they name was counted with rules that were then checked by hand. This page explains the method, the corrections, the limits and the data file.

## How the listings were collected

The listings come from public boards and career pages, without signing in, without accounts and without paid data. Expired and closed listings count, so the data covers 2021 to 2026.

| Collection step | Listings added |
| --- | --- |
| Session 1: startup, SaaS, EU and remote boards | 491 |
| Session 2: boards resumed after a rate limit (Built In pages 6 to 19, SimplyHired) | 198 |
| Session 2: new boards (Talent.com, Workable, Jobvertise) | 268 |
| Session 2: Hacker News threads and Wayback Machine archives | 43 |
| Session 2: EU boards and career pages | 3 |
| **Total** | **1,003** |

Each listing was recorded with company, job title, board, link and location, and with the full description where the board showed one (847 listings). Startups were included when funded or registered as a company. Where that could not be checked, the listing was kept and marked unknown in the source data.

## Listings by source

| Source | Listings | Notes |
| --- | --- | --- |
| Built In | 304 | Includes Built In Chicago. Pages 1 to 5 in session 1, pages 6 to 19 in session 2 |
| Talent.com | 228 | US 189, Italy 15, UK 12, Germany 8, Spain 4. 11 more were dropped as copies of Built In jobs |
| Remotery | 97 | Remote roles. Many rows link to the board's list of jobs |
| Hacker News "Who is hiring" | 91 | 73 monthly threads from 2021 to 2026, through the public Algolia API. Short comments, not full descriptions |
| StepStone | 72 | Germany and Austria, including 6 from archived search pages |
| Dice | 45 | Pages 1 to 5 |
| Glassdoor search pages on the Wayback Machine | 37 | 2021 and 2022 snapshots. Short text fragments that name no docs tool |
| Remote Source | 24 | Remote roles |
| Jobvertise | 23 | |
| SimplyHired | 19 | Most results were copies of Dice or Built In jobs |
| Workable | 17 | |
| Totaljobs | 14 | UK |
| Arbeitnow | 5 | EU |
| Kimeta | 4 | Germany |
| 19 other boards and career pages | 23 | 2 or fewer each, for example SmartRecruiters, Indeed and Profesia.sk |

## Counting rules

- The counting list has 38 docs tools. 32 of them appear in at least one listing. See the [ranking](./tools-ranking.md).
- A tool counts when its name appears in the listing text as a whole word. A listing counts once per tool, however often it names the tool.
- Git and GitHub count as separate tools. XML counts every "XML", including "DITA XML" and "Oxygen XML".
- A company name in a customer list, or a file name in a web address, does not count as a tool.
- Microsoft Office tools are counted with their own rules and reported apart from docs tools. See [Microsoft Office](./microsoft-office.md).
- Every match that could be read two ways was checked by hand.

## Changes from the first count

The first count on 26 Nov 2026 used looser rules. Reading every match by hand on 28 Nov 2026 changed these figures:

| Figure | First count | Now | Reason |
| --- | --- | --- | --- |
| Markdown | 90 | 67 | The rule also matched "MD". All 26 such matches were the US state Maryland |
| Salesforce | 7 | 4 | 3 listings named Salesforce only in a customer list |
| HTML | 61 | 59 | 2 matches were web addresses ending in `.html` |
| Listings that name a docs tool | 306 | 286 | Follows from the changes above |
| Listings that name no docs tool | 697 | 717 | Follows from the changes above |
| Docs tool mentions | 765 | 737 | Follows from the changes above |
| Most named docs tool | Markdown | XML | Follows from the Markdown change |

The first count also used an N-iX listing that names 17 tools as an example. That listing is in the data as row 62, but its text is not stored, so none of its tools are in the counts.

## What is not in the data

- **7 lost listings.** StepStone listings from a May 2021 archived page were counted once, but the archive refused a second download, so they could not be recovered.
- **54 near-miss titles.** Titles such as Technischer Redakteur, Technical Author, Documentation Engineer and Information Developer were collected separately and left out.
- **The largest boards.** LinkedIn, Indeed and Glassdoor block collection without signing in. One Indeed listing was found through search.
- **A job board API pass.** The Arbeitnow, RemoteOK, Remotive and Working Nomads APIs were scanned (6,636 jobs) and added no new technical writer listings.

## Duplicates

Listings were deduplicated by company and job title, and by listing link. Some jobs still appear twice when boards list them under different titles. For example, Dropzone AI appears as rows 51, 129 and 139.

22 rows have a description identical to an earlier row. The data file marks them in the `same_text_as` column. Counting each text once changes no ranking: Markdown would drop from 67 to 65 and XML from 88 to 86.

## Limits

- **Recent listings dominate.** 624 listings (62.2%) are from 2026, because most boards show only open jobs. 242 have no date.
- **US boards dominate.** 674 listings (67.2%) are in the US. Built In and Talent.com supply more than half of all listings.
- **A name is not a requirement.** The counts do not separate required tools from nice-to-have tools. See [required or nice to have](./required-vs-nice-to-have.md).
- **Some links point to a list.** For some sources, the link opens the board's list of jobs, not the single listing.
- **156 listings have no description.** They come from board lists and short comments, so they can only count as naming no tool.

## Data file

[technical-writer-job-listings-2021-2026.csv](pathname:///data/technical-writer-job-listings-2021-2026.csv) has one row per listing. The [listings explorer](pathname:///research/listings) reads the same file.

| Column | Content |
| --- | --- |
| `id` | Row number, used in links on these pages |
| `company` | Company name as the listing gives it |
| `job_title` | Job title |
| `location` | Location as the listing gives it. Empty when none was given |
| `region` | US, EU, UK, Other, Several countries or Not stated. See [US, EU and UK](./regions.md#how-the-region-was-assigned) |
| `source` | Board or page the listing came from |
| `year` | Year posted. Empty when the listing has no date |
| `docs_tools` | Docs tools the listing names, separated by semicolons |
| `microsoft_office` | Microsoft Office tools the listing names, separated by semicolons |
| `has_description` | `yes` when the full description was stored |
| `same_text_as` | The `id` of an earlier row with the same description, if any |
| `listing_url` | Link to the listing, or to the board's list of jobs |

## Other sources

These published sources give context on some pages. No count on these pages comes from them.

| Source | Used on | Date |
| --- | --- | --- |
| [US Bureau of Labor Statistics, Technical Writers](https://www.bls.gov/ooh/media-and-communication/technical-writers.htm) | API documentation roles | Updated 29 Oct 2026 |
| [PayMetricLabs, Technical Writer salary, Ireland](https://www.paymetriclabs.com/ie/salaries/technical-writer) | API documentation roles | Reviewed 4 Sep 2026 |
| [Tryapt, API Writer](https://www.tryapt.ai/careers/api-writer) | API documentation roles | Read 26 Nov 2026 |
| [Cherryleaf, UK software technical writer skills](https://www.cherryleaf.com/2026/10/uk-software-technical-writer-skills/) | Regions, API roles, skills | Published 15 Oct 2026 |
| [cvscored, Technical Writer jobs](https://cvscored.com/en/jobs/role/technical-writer) | Regions | Read 26 Nov 2026 |
| [Traecta, Technical Writer](https://traecta.com/technical-writer) | Regions | Read 26 Nov 2026 |
| [IndoEuroBridge, Technical Writer jobs in Europe](https://indoeurobridge.com/technical-writer-jobs-europe.html) | Regions | Updated 18 Nov 2026 |
| [Jobsprout, Technical Writer resume example](https://www.jobsprout.ai/templates/technical-writer-resume-example) | Skills | Read 26 Nov 2026 |
| [Write the Docs, Salary Survey 2025](https://www.writethedocs.org/surveys/salary-survey/2025/) | Not used for counts: it has no tool breakdown | 755 responses, 48 countries |
