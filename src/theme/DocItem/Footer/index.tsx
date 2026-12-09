import React, {type ReactNode} from 'react';
import Footer from '@theme-original/DocItem/Footer';
import type FooterType from '@theme/DocItem/Footer';
import type {WrapperProps} from '@docusaurus/types';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Props = WrapperProps<typeof FooterType>;

const ISSUE_URL = 'https://github.com/134ch/portfolio-bachwidy-site/issues/new';

// Adds a feedback link under every docs page (Phase 7). The link opens the
// docs-feedback issue form with the page address and title already filled in.
export default function FooterWrapper(props: Props): ReactNode {
  const {metadata} = useDoc();
  const {siteConfig} = useDocusaurusContext();
  const pageUrl = `${siteConfig.url}${metadata.permalink}`;
  const params = new URLSearchParams({
    template: 'docs-feedback.yml',
    title: `Feedback: ${metadata.title}`,
    page: pageUrl,
  });
  return (
    <>
      <Footer {...props} />
      <aside className="docs-feedback" aria-label="Page feedback">
        <p>
          Something unclear, wrong or missing on this page?{' '}
          <a href={`${ISSUE_URL}?${params.toString()}`} target="_blank" rel="noopener noreferrer">
            Send feedback on GitHub
          </a>
          .
        </p>
      </aside>
    </>
  );
}
