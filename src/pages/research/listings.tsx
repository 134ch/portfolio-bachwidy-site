import React, {useEffect, useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './listings.module.css';

// Listings explorer for the technical writer job listings research.
// Reads the same CSV that the research pages link to, so the data has one source.
// See docs/adr/0006-react-data-pages.md for why this page is React and not Markdown.

type Listing = {
  id: number;
  company: string;
  jobTitle: string;
  location: string;
  region: string;
  source: string;
  year: string;
  docsTools: string[];
  office: string[];
  hasDescription: boolean;
  sameTextAs: string;
  url: string;
};

type Filters = {
  q: string;
  region: string;
  year: string;
  source: string;
  tool: string;
  office: string;
  described: boolean;
  hideDuplicates: boolean;
  sort: string;
  id: string;
};

const DATA_PATH = '/data/technical-writer-job-listings-2021-2026.csv';
const PAGE_SIZE = 50;
const DEFAULTS: Filters = {
  q: '',
  region: '',
  year: '',
  source: '',
  tool: '',
  office: '',
  described: false,
  hideDuplicates: false,
  sort: 'id',
  id: '',
};

// Minimal CSV parser for quoted fields, commas and newlines inside quotes.
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') {
        i += 1;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function splitList(value: string): string[] {
  return value
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part !== '');
}

function toListings(rows: string[][]): Listing[] {
  const [header, ...body] = rows;
  const col = (name: string) => header.indexOf(name);
  return body
    .filter((r) => r.length >= header.length)
    .map((r) => ({
      id: Number(r[col('id')]),
      company: r[col('company')],
      jobTitle: r[col('job_title')],
      location: r[col('location')],
      region: r[col('region')],
      source: r[col('source')],
      year: r[col('year')],
      docsTools: splitList(r[col('docs_tools')]),
      office: splitList(r[col('microsoft_office')]),
      hasDescription: r[col('has_description')] === 'yes',
      sameTextAs: r[col('same_text_as')],
      url: r[col('listing_url')],
    }));
}

function readFiltersFromUrl(): Filters {
  if (typeof window === 'undefined') {
    return DEFAULTS;
  }
  const p = new URLSearchParams(window.location.search);
  return {
    q: p.get('q') ?? '',
    region: p.get('region') ?? '',
    year: p.get('year') ?? '',
    source: p.get('source') ?? '',
    tool: p.get('tool') ?? '',
    office: p.get('office') ?? '',
    described: p.get('described') === '1',
    hideDuplicates: p.get('dedupe') === '1',
    sort: p.get('sort') ?? 'id',
    id: p.get('id') ?? '',
  };
}

function writeFiltersToUrl(f: Filters): void {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.region) p.set('region', f.region);
  if (f.year) p.set('year', f.year);
  if (f.source) p.set('source', f.source);
  if (f.tool) p.set('tool', f.tool);
  if (f.office) p.set('office', f.office);
  if (f.described) p.set('described', '1');
  if (f.hideDuplicates) p.set('dedupe', '1');
  if (f.sort !== 'id') p.set('sort', f.sort);
  if (f.id) p.set('id', f.id);
  const query = p.toString();
  window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
}

function matches(l: Listing, f: Filters): boolean {
  if (f.id) {
    return String(l.id) === f.id;
  }
  if (f.q) {
    const needle = f.q.toLowerCase();
    const hay = `${l.company} ${l.jobTitle} ${l.location} ${l.source}`.toLowerCase();
    if (!hay.includes(needle)) return false;
  }
  if (f.region && l.region !== f.region) return false;
  if (f.year === 'none' && l.year !== '') return false;
  if (f.year && f.year !== 'none' && l.year !== f.year) return false;
  if (f.source && l.source !== f.source) return false;
  if (f.tool === 'any' && l.docsTools.length === 0) return false;
  if (f.tool === 'none' && l.docsTools.length > 0) return false;
  if (f.tool && f.tool !== 'any' && f.tool !== 'none' && !l.docsTools.includes(f.tool)) return false;
  if (f.office === 'any' && l.office.length === 0) return false;
  if (f.office === 'none' && l.office.length > 0) return false;
  if (f.office && f.office !== 'any' && f.office !== 'none' && !l.office.includes(f.office)) return false;
  if (f.described && !l.hasDescription) return false;
  if (f.hideDuplicates && l.sameTextAs !== '') return false;
  return true;
}

function sortListings(list: Listing[], sort: string): Listing[] {
  const copy = [...list];
  if (sort === 'company') {
    copy.sort((a, b) => a.company.localeCompare(b.company) || a.id - b.id);
  } else if (sort === 'year') {
    copy.sort((a, b) => (b.year || '0').localeCompare(a.year || '0') || a.id - b.id);
  } else if (sort === 'tools') {
    copy.sort((a, b) => b.docsTools.length - a.docsTools.length || a.id - b.id);
  } else {
    copy.sort((a, b) => a.id - b.id);
  }
  return copy;
}

function countBy(list: Listing[], pick: (l: Listing) => string[]): [string, number][] {
  const counts = new Map<string, number>();
  list.forEach((l) => {
    pick(l).forEach((key) => counts.set(key, (counts.get(key) ?? 0) + 1));
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function percent(part: number, whole: number): string {
  return whole === 0 ? '0%' : `${((part / whole) * 100).toFixed(1)}%`;
}

export default function ListingsExplorer(): React.ReactNode {
  const csvUrl = useBaseUrl(DATA_PATH);
  const [listings, setListings] = useState<Listing[] | null>(null);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<Filters>(DEFAULTS);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setFilters(readFiltersFromUrl());
    fetch(csvUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => setListings(toListings(parseCsv(text))))
      .catch((err: Error) => setError(err.message));
  }, [csvUrl]);

  const update = (patch: Partial<Filters>) => {
    const next = {...filters, ...patch};
    setFilters(next);
    setPage(1);
    writeFiltersToUrl(next);
  };

  const options = useMemo(() => {
    const all = listings ?? [];
    const uniq = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));
    return {
      regions: uniq(all.map((l) => l.region)),
      years: uniq(all.map((l) => l.year).filter((y) => y !== '')).reverse(),
      sources: uniq(all.map((l) => l.source)),
      tools: countBy(all, (l) => l.docsTools).map(([t]) => t),
      office: countBy(all, (l) => l.office).map(([t]) => t),
    };
  }, [listings]);

  const filtered = useMemo(
    () => sortListings((listings ?? []).filter((l) => matches(l, filters)), filters.sort),
    [listings, filters],
  );

  const toolCounts = useMemo(() => countBy(filtered, (l) => l.docsTools), [filtered]);
  const withTool = filtered.filter((l) => l.docsTools.length > 0).length;
  const withOffice = filtered.filter((l) => l.office.length > 0).length;
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const total = listings?.length ?? 0;

  return (
    <Layout
      title="Technical writer job listings explorer"
      description="Search, filter and sort 1,003 technical writer job listings from US and EU job boards, 2021 to 2026.">
      <main className={`container margin-vert--lg ${styles.page}`}>
        <h1>Technical writer job listings explorer</h1>
        <p className={styles.lead}>
          Search, filter and sort all {total ? total.toLocaleString('en-US') : '1,003'} listings from the{' '}
          <Link to="/docs/research/technical-writer-tools-2026">docs tools research</Link>. The tool counts
          below update for the listings you filter. Data as of 26 Nov 2026.{' '}
          <a href={csvUrl} download>
            Download the CSV
          </a>
          .
        </p>

        <form className={styles.filters} onSubmit={(e) => e.preventDefault()} aria-label="Filter listings">
          <label className={styles.search}>
            <span>Search company, title, location or source</span>
            <input
              id="filter-q"
              type="search"
              value={filters.q}
              placeholder="For example Apple, API or Berlin"
              onChange={(e) => update({q: e.target.value, id: ''})}
            />
          </label>
          <label>
            <span>Region</span>
            <select id="filter-region" value={filters.region} onChange={(e) => update({region: e.target.value, id: ''})}>
              <option value="">All regions</option>
              {options.regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Year posted</span>
            <select id="filter-year" value={filters.year} onChange={(e) => update({year: e.target.value, id: ''})}>
              <option value="">All years</option>
              {options.years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
              <option value="none">No date</option>
            </select>
          </label>
          <label>
            <span>Docs tool</span>
            <select id="filter-tool" value={filters.tool} onChange={(e) => update({tool: e.target.value, id: ''})}>
              <option value="">Any or none</option>
              <option value="any">Names at least one docs tool</option>
              <option value="none">Names no docs tool</option>
              {options.tools.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Microsoft Office</span>
            <select id="filter-office" value={filters.office} onChange={(e) => update({office: e.target.value, id: ''})}>
              <option value="">Any or none</option>
              <option value="any">Names Microsoft Office</option>
              <option value="none">Names no Office tool</option>
              {options.office.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Source</span>
            <select id="filter-source" value={filters.source} onChange={(e) => update({source: e.target.value, id: ''})}>
              <option value="">All sources</option>
              {options.sources.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Sort by</span>
            <select id="filter-sort" value={filters.sort} onChange={(e) => update({sort: e.target.value})}>
              <option value="id">Row number</option>
              <option value="company">Company</option>
              <option value="year">Newest first</option>
              <option value="tools">Most docs tools first</option>
            </select>
          </label>
          <div className={styles.checks}>
            <label className={styles.check}>
              <input
                id="filter-described"
                type="checkbox"
                checked={filters.described}
                onChange={(e) => update({described: e.target.checked, id: ''})}
              />
              <span>Only listings with a full description</span>
            </label>
            <label className={styles.check}>
              <input
                id="filter-dedupe"
                type="checkbox"
                checked={filters.hideDuplicates}
                onChange={(e) => update({hideDuplicates: e.target.checked, id: ''})}
              />
              <span>Hide rows with the same text as an earlier row</span>
            </label>
            <button type="button" className="button button--secondary button--sm" onClick={() => update(DEFAULTS)}>
              Clear filters
            </button>
          </div>
        </form>

        {error && (
          <div className="alert alert--danger" role="alert">
            The listings could not be loaded ({error}). Download the CSV instead.
          </div>
        )}
        {!listings && !error && <p>Loading 1,003 listings…</p>}

        {listings && (
          <>
            <section className={styles.summary} aria-label="Summary of the filtered listings">
              <p className={styles.count}>
                <strong>{filtered.length.toLocaleString('en-US')}</strong> of {total.toLocaleString('en-US')} listings.{' '}
                {withTool} ({percent(withTool, filtered.length)}) name a docs tool. {withOffice} (
                {percent(withOffice, filtered.length)}) name Microsoft Office.
                {filters.id && (
                  <>
                    {' '}
                    Showing listing {filters.id} only.{' '}
                    <button type="button" className={styles.linkButton} onClick={() => update({id: ''})}>
                      Show all listings
                    </button>
                  </>
                )}
              </p>
              {toolCounts.length > 0 && (
                <div className={styles.tools}>
                  <h2 className={styles.toolsTitle}>Docs tools in these listings</h2>
                  <ol className={styles.toolList}>
                    {toolCounts.slice(0, 12).map(([tool, n]) => (
                      <li key={tool}>
                        <button
                          type="button"
                          className={styles.toolChip}
                          onClick={() => update({tool, id: ''})}
                          title={`Show only listings that name ${tool}`}>
                          <span>{tool}</span>
                          <span className={styles.toolNum}>
                            {n} · {percent(n, filtered.length)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </section>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Company and job title</th>
                    <th scope="col">Location</th>
                    <th scope="col">Year</th>
                    <th scope="col">Docs tools</th>
                    <th scope="col">Microsoft Office</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((l) => (
                    <tr key={l.id} className={filters.id === String(l.id) ? styles.highlight : undefined}>
                      <td className={styles.num}>{l.id}</td>
                      <td>
                        <a href={l.url} target="_blank" rel="noopener noreferrer" className={styles.company}>
                          {l.company}
                        </a>
                        <div className={styles.title}>{l.jobTitle}</div>
                        {!l.hasDescription && <div className={styles.note}>No description stored</div>}
                        {l.sameTextAs && <div className={styles.note}>Same text as row {l.sameTextAs}</div>}
                      </td>
                      <td>
                        {l.location || 'Not given'}
                        <div className={styles.note}>{l.region}</div>
                      </td>
                      <td className={styles.num}>{l.year || 'No date'}</td>
                      <td>
                        {l.docsTools.length === 0 ? (
                          <span className={styles.none}>None</span>
                        ) : (
                          <ul className={styles.chips}>
                            {l.docsTools.map((t) => (
                              <li key={t} className={styles.chip}>
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                      <td>
                        {l.office.length === 0 ? (
                          <span className={styles.none}>None</span>
                        ) : (
                          <ul className={styles.chips}>
                            {l.office.map((t) => (
                              <li key={t} className={`${styles.chip} ${styles.officeChip}`}>
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                      <td className={styles.source}>{l.source}</td>
                    </tr>
                  ))}
                  {shown.length === 0 && (
                    <tr>
                      <td colSpan={7}>No listings match these filters. Clear a filter to see more.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {pages > 1 && (
              <nav className={styles.pager} aria-label="Pages of listings">
                <button
                  type="button"
                  className="button button--secondary button--sm"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}>
                  Previous
                </button>
                <span>
                  Page {page} of {pages}
                </span>
                <button
                  type="button"
                  className="button button--secondary button--sm"
                  disabled={page === pages}
                  onClick={() => setPage(page + 1)}>
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </main>
    </Layout>
  );
}
