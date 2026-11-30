---
title: Docs tools in 1,003 technical writer job listings
sidebar_label: Docs tools in job listings
description: Which documentation tools 1,003 technical writer job listings from US and EU job boards name, from 2021 to 2026.
---

Fewer than 3 in 10 technical writer job listings name a docs tool, and no single docs tool appears in more than 9 in 100. This page counts the docs tools named in 1,003 listings from US and EU job boards, posted from 2021 to 2026. Data as of 26 Nov 2026.

## At a glance

| Measure | Value |
| --- | --- |
| Job listings | 1,003 |
| Listings with a full description | 847 |
| Listings that name at least one docs tool | 286 (28.5%) |
| Listings that name no docs tool | 717 (71.5%) |
| Most named docs tool | XML, in 88 listings (8.8%) |
| Listings that name Microsoft Office in any form | 361 (36.0%) |

## Top 10 docs tools

XML, Confluence and Git lead, and the gap between the first and the tenth tool is about 5 percentage points. Each count is the number of listings that name the tool at least once.

![Bar chart of the top 10 docs tools as a share of 1,003 technical writer job listings. XML 8.8%, Confluence 7.9%, Git 7.1%, Markdown 6.7%, Jira 6.4%, HTML 5.9%, FrameMaker 4.8%, GitHub 4.1%, MadCap Flare 3.8%, DITA 3.7%.](/img/research/2026-tw-tools-top10.png)

| Rank | Tool | Listings | Share |
| --- | --- | --- | --- |
| 1 | XML | 88 | 8.8% |
| 2 | Confluence | 79 | 7.9% |
| 3 | Git | 71 | 7.1% |
| 4 | Markdown | 67 | 6.7% |
| 5 | Jira | 64 | 6.4% |
| 6 | HTML | 59 | 5.9% |
| 7 | FrameMaker | 48 | 4.8% |
| 8 | GitHub | 41 | 4.1% |
| 9 | MadCap Flare | 38 | 3.8% |
| 10 | DITA | 37 | 3.7% |

The rest of the list, in listings: CSS 34, Oxygen XML 15, Snagit 11, OpenAPI 9, MkDocs 8, Swagger 8, Docusaurus 7, Camtasia 5, Sphinx 5, Zendesk Guide 5, Draw.io 4, GitBook 4, Lucidchart 4, Mintlify 4, ReadMe 4, Salesforce 4, Figma 3, Notion 3, Postman 3, VS Code 3, Heretto 1, Paligo 1.

## Two tracks

Docs tools fall into two groups that rarely appear in the same listing. Of the 215 listings that name a tool from either group, 177 (82%) name only one group.

| Group | Tools | Listings that name only this group |
| --- | --- | --- |
| Docs-as-code | Markdown, Git, GitHub | 74 |
| Structured authoring | XML, DITA, FrameMaker, MadCap Flare, Oxygen XML | 103 |
| Both groups | | 38 |

![Diagram of the two tracks. Docs-as-code: Markdown, Git and GitHub. Structured authoring: XML, DITA, FrameMaker and MadCap Flare. Used in both: Confluence, Jira and HTML. A bar shows 74 listings name docs-as-code only, 38 name both and 103 name structured authoring only.](/img/research/2026-tw-tools-two-tracks.png)

Some tools usually come in pairs:

| If a listing names | It also names | Share |
| --- | --- | --- |
| Markdown | Git | 42 of 67 (63%) |
| DITA | XML | 28 of 37 (76%) |
| Jira | Confluence | 44 of 64 (69%) |

Confluence, Jira and HTML appear with both groups. For example, of the 79 listings that name Confluence, 32 also name a docs-as-code tool and 22 a structured authoring tool.

## Tools that are not docs tools

Microsoft Office is named more often than any docs tool, but it is a general office suite, so it is counted apart from the docs tools. It appears in 361 listings (36.0%) in any form, and Microsoft Word alone in 216 (21.5%).

| Office tool | Listings |
| --- | --- |
| Microsoft Word | 216 |
| Microsoft Office or Microsoft 365, apps not named | 213 |
| PowerPoint | 156 |
| Excel | 132 |
| SharePoint | 100 |
| Visio | 94 |

Of the 717 listings that name no docs tool, 227 name Microsoft Office.

## How the data was collected

The listings were collected on 26 Nov 2026 from public job boards, without signing in and without paid data. Expired listings count, so the data covers 2021 to 2026.

| Source | Listings |
| --- | --- |
| Built In | 304 |
| Talent.com (US, UK, DE, IT, ES) | 228 |
| Remotery | 97 |
| Hacker News "Who is hiring" threads | 91 |
| StepStone, including archived search pages | 71 |
| Dice | 45 |
| Glassdoor search pages archived on the Wayback Machine | 37 |
| 25 other boards and career pages | 130 |

The counting rules:

- A listing appears once. Duplicates were removed by company and job title, and by listing address.
- A listing counts once for each tool it names, however many times it names the tool.
- A tool counts when its name appears in the listing text as a whole word. "MD" does not count as Markdown, because in these listings it is the US state Maryland.
- A company name in a customer list, or a file name in a web address, does not count as a tool.
- Microsoft Word counts only as the application. "Send your resume in Word format" does not count.
- Every match that could be read two ways was checked by hand, and a random sample of 30 Microsoft Word matches was read in full. All 30 were requests for the application.

## Limits

- **Recent listings dominate.** 624 listings (62.2%) are from 2026, because most boards show only open jobs. 242 listings have no date.
- **US boards dominate.** Built In and Talent.com supply more than half of the listings.
- **The largest boards are missing.** LinkedIn, Indeed and Glassdoor block collection without signing in.
- **A name is not a requirement.** The count does not separate required tools from nice-to-have tools.
- **Some links point to a list.** For some sources, the link in the data opens the board's list of jobs, not the single listing.

## Download the data

The full list of 1,003 listings is a CSV file: [technical-writer-job-listings-2021-2026.csv](pathname:///data/technical-writer-job-listings-2021-2026.csv).

| Column | Content |
| --- | --- |
| `id` | Row number |
| `company` | Company name as it appears in the listing |
| `job_title` | Job title |
| `source` | Job board or page the listing came from |
| `listing_url` | Link to the listing, or to the board's list of jobs |
| `year` | Year the listing was posted. Empty when the listing has no date |
| `docs_tools` | Docs tools the listing names, separated by semicolons |
| `microsoft_office` | Microsoft Office tools the listing names, separated by semicolons |
