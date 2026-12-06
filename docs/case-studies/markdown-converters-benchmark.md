---
title: Benchmarking three Markdown converters for LLM doc ingestion
sidebar_label: Markdown converters benchmark
sidebar_position: 1
description: Case study measuring whether HTML-to-Markdown converters drop documentation content before a large language model reads it.
---

HTML-to-Markdown converters can drop documentation content without warning before a large language model (LLM) reads the page. This case study summarizes a benchmark published on 25 Nov 2026 that tested 3 Markdown converters across 12 fixture pages and 36 retrieval questions.

## What the benchmark tested

The test measured whether converting HTML documentation pages into Markdown preserves embedded facts, or "needles," for downstream LLM retrieval. When a converter strips tables, code blocks, callouts, or structured sections during extraction, an LLM querying the output misses those facts without any visible error.

## Test setup

Bach built 12 controlled HTML test fixture pages and hosted them at [test.bachwidy.site](https://test.bachwidy.site). Each fixture page contained target facts designed to test whether converters keep critical documentation details intact.

The benchmark tested 3 Markdown converters against all 12 fixture pages, followed by an LLM evaluation step using 36 retrieval questions:

- **Converters tested:** Crawl4AI, Firecrawl, and Jina.
- **Fixture set:** 12 HTML pages on `test.bachwidy.site`.
- **LLM evaluation:** 36 retrieval questions run against the converted output.

## Results

None of the 3 tools completed the full extraction and LLM retrieval pipeline with a perfect score. Crawl4AI preserved all 12 needles in the conversion step, while Firecrawl and Jina each preserved 11 of 12.

| Stage | Scope | Measured result |
| --- | --- | --- |
| Needle extraction (Crawl4AI) | 12 fixture pages | 12/12 needles preserved |
| Needle extraction (Firecrawl) | 12 fixture pages | 11/12 needles preserved |
| Needle extraction (Jina) | 12 fixture pages | 11/12 needles preserved |
| Downstream LLM evaluation | 36 retrieval questions | 27/36 questions answered accurately |

## Implications for documentation pipelines

Testing conversion output directly shows where ingestion pipelines lose information before retrieval begins. Even when converters preserve most or all target facts from HTML, the downstream LLM step answered 27/36 questions accurately.

> [!NOTE]
> This page records only the verified counts from the published benchmark. Full fixture breakdowns and converter outputs appear in the original 3,941-word write-up.

## Sources

- Published benchmark article (25 Nov 2026, 3,941 words): [I Spent 7 Hours Testing 3 Markdown Converters. Not one scored full mark.](https://www.linkedin.com/pulse/i-spent-7-hours-testing-3-markdown-converters-one-full-widyantoro-rc7oc)
- HTML test fixtures: [test.bachwidy.site](https://test.bachwidy.site)

## Related pages

- [All writing and sites](../writing-and-sites.md): the LinkedIn article and the test fixtures site behind this case study.
- [Case study template](../about-this-build/templates/case-study-template.md): the structure this page follows.
- [Research](../research/technical-writer-tools-2026.md): another dataset-backed piece on this site.
