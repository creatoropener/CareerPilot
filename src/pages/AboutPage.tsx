import {
  ArrowRight, BellRing, Bookmark, Building2, CalendarClock, FileText, Globe2, Search, ShieldCheck, Sparkles, Target,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { InfoLayout } from './InfoLayout';
import { Link } from '../components/Link';
import { PAGE_PATHS, REPO_URL } from '../lib/route';

const PRINCIPLES: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <CalendarClock size={19} />, title: 'Fresh and real', text: 'You choose how recent a listing must be, from 1 day to 4 weeks. Search pages, category pages and listings with no verifiable posting date are filtered out, so what you see is a real, recent opening.' },
  { icon: <Target size={19} />, title: 'Honest about fit', text: 'Every match percentage comes from a transparent keyword comparison with the skills you listed. AI can explain a match, but it never changes the score, and nothing is presented as more certain than it is.' },
  { icon: <ShieldCheck size={19} />, title: 'Yours to keep', text: 'Your profile, saved jobs, notes and letters stay in your own browser. You can export or delete them at any time, and no sign-up is needed.' },
];

const FEATURES: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <FileText size={19} />, title: 'Profile from your CV', text: 'Upload a PDF, DOCX or text CV. It is read in your browser, and the file is never uploaded. Review the suggested roles and skills, or ask AI for a deeper read.' },
  { icon: <Globe2 size={19} />, title: 'Search worldwide', text: 'Pick up to five cities or countries and choose from 97 job sites. Only the sites you tick are searched.' },
  { icon: <Search size={19} />, title: 'Clear, ranked matches', text: 'See each listing as "Role — Company", with the skills it mentions, the skills it does not, and the text it was judged on.' },
  { icon: <Sparkles size={19} />, title: 'AI explanations', text: 'Ask NVIDIA Nemotron for strengths, gaps and what to verify before you apply. It is optional and always on request.' },
  { icon: <Bookmark size={19} />, title: 'Application tracker', text: 'Move jobs through Saved, Applied, Interview, Offer and Rejected, add notes, set follow-up reminders and export to CSV.' },
  { icon: <BellRing size={19} />, title: 'Saved searches', text: 'Re-run a favourite search in one click and see which listings are new since you last looked.' },
  { icon: <Building2 size={19} />, title: 'Follow companies', text: 'Follow employers that use Greenhouse or Lever and read their openings directly, with the date each was really posted.' },
  { icon: <FileText size={19} />, title: 'Tailored cover letters', text: 'Draft a letter for one listing, edit it, keep it and download it. Anything the tool does not know is left as a placeholder instead of being invented.' },
];

const STEPS = [
  { title: 'Build your profile', text: 'Add target job titles, skills and places, or start from your CV.' },
  { title: 'Search', text: 'Pick your sites and how recent listings must be, then run the search.' },
  { title: 'Review and decide', text: 'Read why each job matches, what is missing, and the listing text itself.' },
  { title: 'Track and follow up', text: 'Save jobs, record when you apply and let reminders keep you on schedule.' },
];

/** About CareerPilot: the mission, what the platform does, and a way to get started. */
export default function AboutPage() {
  return (
    <InfoLayout page="about">
      <div className="info-wrap">
        <header className="info-hero about-hero">
          <div className="eyebrow"><span className="eyebrow-dot" /> ABOUT CAREERPILOT</div>
          <h1 id="page-title" tabIndex={-1}>Manage and accelerate your career, <span>one clear step at a time.</span></h1>
          <p className="info-lead">CareerPilot exists to help job seekers find the right openings faster and stay organised while they pursue them. It searches public job listings, shows you honestly how well each one fits your experience, and gives you one place to track every application.</p>
          <div className="info-cta">
            <Link className="primary-button" to={PAGE_PATHS.app}>Get started — no sign-up needed <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="secondary-button" to={PAGE_PATHS.privacy}>How we handle your data</Link>
          </div>
        </header>

        <section className="info-section" aria-labelledby="mission-title">
          <h2 id="mission-title">What we stand for</h2>
          <p className="section-lead">A job search is stressful enough. CareerPilot is built to reduce noise and uncertainty, not add to them.</p>
          <ul className="card-grid three">
            {PRINCIPLES.map((item) => (
              <li className="info-card" key={item.title}><span className="info-card-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p></li>
            ))}
          </ul>
        </section>

        <section className="info-section" aria-labelledby="features-title">
          <h2 id="features-title">What you can do with CareerPilot</h2>
          <ul className="card-grid four">
            {FEATURES.map((item) => (
              <li className="info-card" key={item.title}><span className="info-card-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p></li>
            ))}
          </ul>
        </section>

        <section className="info-section" aria-labelledby="how-title">
          <h2 id="how-title">How it works</h2>
          <ol className="steps">
            {STEPS.map((step, index) => (
              <li key={step.title}><span className="step-number" aria-hidden="true">{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>
            ))}
          </ol>
        </section>

        <section className="info-section" aria-labelledby="built-title">
          <h2 id="built-title">Built in the open</h2>
          <p>CareerPilot is open source under the MIT licence. It is built with React and TypeScript and hosted on Vercel. Listings are found with the Tavily search API, and AI features use NVIDIA Nemotron through Nebius Token Factory. The <Link to={PAGE_PATHS.privacy}>Privacy Policy</Link> explains exactly what each service receives. You can read the code and report problems on <a href={REPO_URL} target="_blank" rel="noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a>.</p>
          <p>CareerPilot is a search and organising tool. It is not a recruiter, an employer or a job board, and it does not apply to jobs for you.</p>
        </section>

        <section className="cta-band" aria-labelledby="cta-title">
          <div>
            <h2 id="cta-title">Ready to find your next role?</h2>
            <p>Start with a few job titles and skills. No account is needed, and your data stays on your device.</p>
          </div>
          <Link className="primary-button" to={PAGE_PATHS.app}>Start your search <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>
      </div>
    </InfoLayout>
  );
}
