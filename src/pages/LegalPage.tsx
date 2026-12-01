import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { InfoLayout } from './InfoLayout';
import { LEGAL_UPDATED, longDate } from '../lib/route';
import type { PageId } from '../lib/route';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface Props {
  page: Exclude<PageId, 'app'>;
  eyebrow: string;
  title: string;
  lead: ReactNode;
  /** A short plain-language box shown before the numbered sections. */
  summary?: { title: string; content: ReactNode };
  sections: LegalSection[];
  /** Extra content after the last section (for example the data controls on the privacy page). */
  after?: ReactNode;
}

/** The shared layout of the Privacy Policy and the Terms of Service: heading, contents list, numbered sections. */
export function LegalPage({ page, eyebrow, title, lead, summary, sections, after }: Props) {
  const [tocOpen, setTocOpen] = useState(false);
  const listId = useId();
  return (
    <InfoLayout page={page}>
      <div className="info-wrap">
        <header className="info-hero legal-hero">
          <div className="eyebrow"><span className="eyebrow-dot" /> {eyebrow}</div>
          <h1 id="page-title" tabIndex={-1}>{title}</h1>
          <p className="info-lead">{lead}</p>
          <p className="legal-updated">Last updated: <time dateTime={LEGAL_UPDATED}>{longDate(LEGAL_UPDATED)}</time></p>
        </header>

        <div className="legal-layout">
          <nav className="legal-toc" aria-label="On this page">
            <button type="button" className="toc-toggle" aria-expanded={tocOpen} aria-controls={listId} onClick={() => setTocOpen((open) => !open)}>
              On this page <ChevronDown size={16} className={tocOpen ? 'chevron open' : 'chevron'} aria-hidden="true" />
            </button>
            <p className="toc-title" aria-hidden="true">On this page</p>
            <ol id={listId} className={tocOpen ? 'toc-list open' : 'toc-list'}>
              {sections.map((section, index) => (
                <li key={section.id}><a href={`#${section.id}`} onClick={() => setTocOpen(false)}><span>{index + 1}.</span> {section.title}</a></li>
              ))}
            </ol>
          </nav>

          <div className="legal-body">
            {summary && <aside className="legal-summary" aria-label={summary.title}><h2>{summary.title}</h2>{summary.content}</aside>}
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="legal-section" aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}><span aria-hidden="true">{index + 1}.</span> {section.title}</h2>
                {section.content}
              </section>
            ))}
            {after}
          </div>
        </div>
      </div>
    </InfoLayout>
  );
}
