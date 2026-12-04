import { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { LegalPage } from './LegalPage';
import type { LegalSection } from './LegalPage';
import { Link } from '../components/Link';
import { downloadText } from '../lib/format';
import { clearCareerPilotData, exportCareerPilotData } from '../lib/privacy';
import { CONTACT_URL, PAGE_PATHS } from '../lib/route';

const SECTIONS: LegalSection[] = [
  {
    id: 'scope',
    title: 'Who we are and what this policy covers',
    content: (
      <>
        <p>CareerPilot Job Radar (“CareerPilot”, “we”, “us”) is a free web application that helps people find and organise job opportunities. This policy explains what information the application handles, why, who else receives it, and the choices you have. It applies to the CareerPilot website and its server functions.</p>
        <p>CareerPilot is designed to be local-first: most of your information is kept in your own browser and is not sent to us at all.</p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Account information',
    content: (
      <>
        <p>CareerPilot does not currently have user accounts, passwords or sign-in. We therefore do not collect names, email addresses or other account details, and there is nothing to log in to.</p>
        <p>If we ever add accounts, we will update this policy and tell you what is collected before it is collected.</p>
      </>
    ),
  },
  {
    id: 'collect',
    title: 'Information we handle',
    content: (
      <>
        <h3>Kept only on your device</h3>
        <p>The following is stored in your browser’s local storage and is not sent to us unless it is part of an action you take (see below):</p>
        <ul>
          <li>Your career profile: target job titles, skills, preferred places, work preference, education, and any resume or experience text you paste or extract from a CV.</li>
          <li>Jobs you save, with their application stage, dates, follow-up reminders and your notes.</li>
          <li>Saved searches, the companies you follow, your cover letters, and the name you type for letter sign-offs.</li>
        </ul>
        <p>When you upload a CV (PDF, DOCX or text), the file is read inside your browser. The file itself is never uploaded; only the text you choose to use stays in your profile.</p>
        <h3>Sent to our servers when you take an action</h3>
        <ul>
          <li><strong>Job search:</strong> your target titles, skills, places, work preference, time window, chosen job sites and followed companies. When you press “Search More Jobs”, identifiers of listings already shown are also sent so they are not repeated. Your resume text is not part of a search.</li>
          <li><strong>AI features, only when you click them:</strong> “Extract profile with Nemotron” sends your resume text; “Explain with Nemotron” sends the job title and listing text, your target roles, skills, preferred places and education, and your resume text only if you tick the box for it; “Cover letter” sends the job title and listing text, your target roles, skills and education, the name and emphasis you type, and your resume text only if you tick the box for that letter.</li>
        </ul>
        <h3>Technical information</h3>
        <p>When your browser contacts our servers, your IP address is used briefly in the server’s memory to limit how many requests one visitor can make. It is not written to a database by CareerPilot. Our hosting provider may keep ordinary request logs (such as IP address, time and requested address) under its own policies.</p>
        <p>CareerPilot does not set cookies, and it does not use analytics, advertising or tracking tools.</p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use information',
    content: (
      <>
        <p>We use the information above only to provide the features you ask for: finding and ranking listings, explaining matches, drafting letters, and protecting the service from abuse through rate limits. We do not sell your information, use it for advertising, or build profiles about you.</p>
        <p>Your information is not used by CareerPilot to train AI models. The AI provider’s own terms apply to what it receives (see “Third-party services”).</p>
      </>
    ),
  },
  {
    id: 'storage',
    title: 'Storage and security',
    content: (
      <>
        <p>Your profile, saved jobs, searches and letters are stored in your browser on your device. CareerPilot’s servers do not keep a copy. The server functions process each request and return a result; they do not save your profile, resume text or letters. To save cost and time, a search result may be held in the server’s memory for up to 10 minutes so an identical search can be answered again without repeating it.</p>
        <p>Traffic between your browser and CareerPilot is encrypted with HTTPS, and the keys for search and AI providers are kept on the server and never sent to your browser. Local storage is not encrypted, so anyone who can use your browser profile can read it. On a shared or public computer, delete your data when you finish (see “Your rights and choices”). No online service can promise perfect security.</p>
      </>
    ),
  },
  {
    id: 'third-parties',
    title: 'Third-party services and AI processing',
    content: (
      <>
        <p>CareerPilot relies on the following services. Each receives only what is needed for its part of the job:</p>
        <ul>
          <li><strong>Vercel</strong> hosts the website and runs the server functions.</li>
          <li><strong>Tavily</strong> provides web search. It receives search queries built from your target titles, skills and places, plus the job sites you selected. Your resume text is not sent to it.</li>
          <li><strong>Nebius Token Factory, running NVIDIA Nemotron models,</strong> provides AI features: planning search queries (from your titles, skills and places), extracting a profile from resume text, explaining a match, and drafting a cover letter. It receives the information listed under “Sent to our servers when you take an action”, and only when you use those features or run a search.</li>
          <li><strong>Greenhouse and Lever</strong> public job-board interfaces are contacted only for companies you follow. They receive the company’s board name, not your personal information.</li>
        </ul>
        <p>Search results link to job sites and employers. When you open a listing you leave CareerPilot, and that site’s own privacy policy applies. We cannot control it.</p>
        <p>AI output can be wrong, generic or incomplete. It is shown as a suggestion, it never changes a match score, and no decision about you is made automatically. Please review the <Link to={PAGE_PATHS.terms}>Terms of Service</Link> for more on AI-generated content.</p>
        <p>These providers may process information in countries other than your own. Their handling of data is governed by their own terms and privacy policies.</p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long information is kept',
    content: (
      <p>Information in your browser stays there until you delete it, clear your browser data, or use a different browser or device. We do not keep your profile or letters on our servers. Short-lived search results in server memory expire after about 10 minutes. Providers and the hosting service keep information according to their own policies.</p>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights and choices',
    content: (
      <>
        <p>Because your data is on your device, you are in control of it:</p>
        <ul>
          <li><strong>Access and export:</strong> use the download button in the app’s top bar (“Export backup”) for a backup you can restore later, or download a copy of everything stored on this device from the panel below.</li>
          <li><strong>Correction:</strong> edit your profile, jobs, notes and letters in the app at any time.</li>
          <li><strong>Deletion:</strong> remove a saved job, saved search or letter in the app, use “Clear profile”, or delete everything CareerPilot has stored on this device with the button below. Clearing your browser’s site data does the same.</li>
          <li><strong>Choice about AI:</strong> every AI feature runs only when you click it, and sharing your resume text with the AI is a separate opt-in each time.</li>
        </ul>
        <p>Depending on where you live, you may have further rights over personal data, such as objecting to or restricting processing, or complaining to a data-protection authority. Since we hold no copy of your profile, we usually cannot retrieve or change it for you, but you can ask us a question or make a request through the contact details below. Please do not post personal information in public requests.</p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    content: <p>CareerPilot is intended for people looking for work and is not directed to children under 16. We do not knowingly collect information from children.</p>,
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: <p>We may update this policy as CareerPilot changes. The “Last updated” date at the top shows when it last changed. If we make a significant change, such as adding accounts, we will say so clearly in the application before it takes effect.</p>,
  },
  {
    id: 'contact',
    title: 'Contact us',
    content: <p>Questions or requests about this policy can be sent through the project’s <a href={CONTACT_URL} target="_blank" rel="noreferrer">issue tracker on GitHub<span className="sr-only"> (opens in a new tab)</span></a>. Issues there are public, so please do not include personal details.</p>,
  },
];

/** The controls that make the "your rights" section real: a copy of the data, and a way to delete it. */
function DataControls() {
  const params = new URLSearchParams(window.location.search);
  const deleted = params.get('deleted');
  const [message, setMessage] = useState(deleted === null ? '' : Number(deleted) > 0
    ? 'Done. Everything CareerPilot had stored on this device has been deleted.'
    : 'There was no CareerPilot data on this device.');

  function download() {
    try {
      downloadText(`careerpilot-device-data-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(exportCareerPilotData(window.localStorage), null, 2), 'application/json');
      setMessage('Your data was downloaded as a JSON file. It is a readable copy; to move your data to another browser, use “Export backup” in the app instead.');
    } catch {
      setMessage('Your browser did not allow access to its stored data.');
    }
  }

  function erase() {
    if (!window.confirm('Delete your profile, saved jobs, saved searches and cover letters from this device? This cannot be undone. Download a copy first if you want to keep it.')) return;
    try {
      const count = clearCareerPilotData(window.localStorage);
      // A fresh page load makes sure nothing still open in this tab writes the data back.
      window.location.assign(`${PAGE_PATHS.privacy}?deleted=${count}`);
    } catch {
      setMessage('Your browser did not allow access to its stored data.');
    }
  }

  return (
    <section className="legal-section data-controls" id="your-data" aria-labelledby="your-data-title">
      <h2 id="your-data-title">Your data on this device</h2>
      <p>These buttons work on this browser only. Nothing is sent anywhere.</p>
      <div className="info-cta">
        <button type="button" className="secondary-button" onClick={download}><Download size={15} aria-hidden="true" /> Download a copy of my data</button>
        <button type="button" className="secondary-button danger-button" onClick={erase}><Trash2 size={15} aria-hidden="true" /> Delete all my data on this device</button>
      </div>
      <p className="data-message" role="status">{message}</p>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <LegalPage
      page="privacy"
      eyebrow="PRIVACY POLICY"
      title="Privacy Policy"
      lead="Your career information is personal. This page explains in plain language what CareerPilot keeps, what it shares and with whom, and how you can export or delete your data."
      summary={{
        title: 'The short version',
        content: (
          <ul>
            <li>There are no accounts. Your profile, saved jobs, notes and letters stay in your browser.</li>
            <li>Searches and the AI features you click send only what they need to our server and to the search and AI providers listed below.</li>
            <li>Your resume text is sent to an AI model only when you click an AI feature that needs it.</li>
            <li>We do not sell your data, show ads, or use tracking cookies.</li>
            <li>You can download or delete everything on this device at any time.</li>
          </ul>
        ),
      }}
      sections={SECTIONS}
      after={<DataControls />}
    />
  );
}
