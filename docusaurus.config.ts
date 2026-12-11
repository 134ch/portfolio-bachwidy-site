import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkGithubAdmonitionsToDirectives from 'remark-github-admonitions-to-directives';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Bach Widy Portfolio',
  tagline: 'Documentation, case studies and the build log behind them.',
  favicon: 'img/favicon.svg',

  // Shared type with bachwidy.site (ADR-0005).
  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
      type: 'text/css',
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Prepares the site for Docusaurus v4 (3.10 is the last v3 release)
    // v4 turns Docusaurus Faster on by default. Faster loads the @swc/html native addon,
    // which refuses to start on Cloudflare's build image (cache folder permission check).
    // See docs/build-log for the failed builds. Revisit when the SWC issue is resolved.
    faster: false,
  },

  // Parse .md files as CommonMark and only .mdx files as MDX (ADR-0001: plain Markdown).
  // This also allows HTML comments, which Vale uses to switch rules off on purpose.
  markdown: {
    format: 'detect',
    // Diagrams are written as Mermaid code blocks, so they live in the same
    // Markdown, are reviewed in the same diff and need no image files.
    mermaid: true,
  },
  themes: [
    '@docusaurus/theme-mermaid',
    // Local search (Phase 7): the index is built with the site, so search
    // works without a third-party service or an account.
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        explicitSearchResultPath: true,
        highlightSearchTermsOnTargetPage: false,
        searchResultLimits: 8,
      },
    ],
  ],

  url: 'https://docs.bachwidy.site',
  baseUrl: '/',

  organizationName: '134ch',
  projectName: 'portfolio-bachwidy-site',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/134ch/portfolio-bachwidy-site/tree/main/',
          // Lets pages use GitHub-style alerts (> [!NOTE]) so the same
          // Markdown also works on GitHub and in a Confluence sync.
          beforeDefaultRemarkPlugins: [remarkGithubAdmonitionsToDirectives],
        },
        // Articles live under docs/ instead of the blog plugin (ADR-0007).
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Bach Widy Portfolio',
      logo: {
        alt: 'BW, the Bach Widy logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/docs/about', label: 'About', position: 'left'},
        {to: '/docs/writing-and-sites', label: 'Writing and sites', position: 'left'},
        {
          to: '/docs/case-studies/markdown-converters-benchmark',
          label: 'Case studies',
          position: 'left',
        },
        {
          to: '/docs/research/technical-writer-tools-2026',
          label: 'Research',
          position: 'left',
        },
        {to: '/docs/api/', label: 'API', position: 'left'},
        {to: '/docs/mcp/', label: 'MCP', position: 'left'},
        {to: '/docs/services', label: 'Services', position: 'left'},
        {to: '/docs/contact', label: 'Contact', position: 'left'},
        {
          href: 'https://github.com/134ch/portfolio-bachwidy-site',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'This site',
          items: [
            {label: 'Start here', to: '/docs/intro'},
            {label: 'About', to: '/docs/about'},
            {label: 'Services', to: '/docs/services'},
            {label: 'Contact', to: '/docs/contact'},
            {label: 'Documentation plan', to: '/docs/about-this-build/docs-plan'},
            {label: 'Style guide', to: '/docs/about-this-build/style-guide'},
            {label: 'Brand book', to: '/brandbook'},
          ],
        },
        {
          title: 'Work and writing',
          items: [
            {
              label: 'Case studies',
              to: '/docs/case-studies/markdown-converters-benchmark',
            },
            {label: 'Guides', to: '/docs/guides/run-docs-checks-locally'},
            {label: 'Articles', to: '/docs/articles'},
            {label: 'All writing and sites', to: '/docs/writing-and-sites'},
          ],
        },
        {
          title: 'Research',
          items: [
            {label: 'Docs tools in job listings', to: '/docs/research/technical-writer-tools-2026'},
            {label: 'Listings explorer', to: '/research/listings'},
            {label: 'API', to: '/docs/api/'},
            {label: 'MCP server', to: '/docs/mcp/'},
          ],
        },
        {
          title: 'Process',
          items: [
            {label: 'Build log', to: '/docs/build-log'},
            {label: 'Changelog', to: '/docs/changelog'},
            {label: 'Decision records', to: '/docs/adr'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Bachtiar Widyantoro. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
