import { LegalPage } from './LegalPage';
import type { LegalSection } from './LegalPage';
import { Link } from '../components/Link';
import { CONTACT_URL, PAGE_PATHS, REPO_URL } from '../lib/route';

const SECTIONS: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Agreement to these terms',
    content: (
      <>
        <p>These Terms of Service (“Terms”) govern your use of CareerPilot Job Radar (“CareerPilot”, “the service”, “we”, “us”). By using the service you agree to them. If you do not agree, please do not use it.</p>
        <p>You must be old enough to enter a binding agreement where you live, and at least 16 years old. If you use CareerPilot for an organisation, you confirm you may accept these Terms for it. Our <Link to={PAGE_PATHS.privacy}>Privacy Policy</Link> explains how information is handled and forms part of how we operate the service.</p>
      </>
    ),
  },
  {
    id: 'service',
    title: 'What CareerPilot is',
    content: (
      <>
        <p>CareerPilot is a tool that searches public job listings, ranks them against the profile you enter, helps you track applications and drafts supporting text. It is currently provided without charge.</p>
        <p>CareerPilot is not an employer, recruiter or employment agency. It does not apply for jobs on your behalf, and it does not guarantee that you will find a job, an interview or an offer. Listings come from public web sources and are not verified by us.</p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Your responsibilities and accounts',
    content: (
      <>
        <p>CareerPilot does not currently have user accounts. Your profile, saved jobs, notes and letters are stored in your own browser, so you are responsible for your device and browser, for keeping backups you want to keep (the “Export backup” button creates one), and for the security of any accounts you hold on other websites.</p>
        <p>If accounts are introduced, you will be responsible for keeping your sign-in details confidential, for the information you provide and for activity under your account, and you must tell us promptly if you suspect unauthorised use.</p>
        <p>You are responsible for the accuracy of the information you enter and for what you send to employers. Always check a listing on the original site before you rely on it.</p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    content: (
      <>
        <p>You agree to use CareerPilot lawfully and fairly. You must not:</p>
        <ul>
          <li>break the law or the rights of others, or use the service to harass, defraud or mislead anyone, including by presenting false qualifications or experience in an application;</li>
          <li>try to disrupt, overload or gain unauthorised access to the service or its connections to other systems;</li>
          <li>get around limits on how often you can search, or use scripts or bots to send large numbers of requests;</li>
          <li>submit malicious code, or content you have no right to share, including other people’s personal information;</li>
          <li>use the service or its output to build a competing data collection, or to copy listings from job sites in breach of those sites’ rules; or</li>
          <li>ask the AI features to produce unlawful, hateful or deceptive content.</li>
        </ul>
        <p>We may limit or block use that appears to break these rules or to put the service at risk.</p>
      </>
    ),
  },
  {
    id: 'your-content',
    title: 'Your content',
    content: (
      <p>You keep ownership of the profile, resume text, notes and letters you create. You give us permission to process them only as needed to provide the features you use, such as sending resume text to an AI model when you ask for an AI feature. This permission ends when the request is complete. We do not claim any rights to your content beyond this.</p>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    content: (
      <>
        <p>The CareerPilot name, logo and design belong to the project. The source code is released under the MIT licence, which applies to the code as published in the <a href={REPO_URL} target="_blank" rel="noreferrer">project repository<span className="sr-only"> (opens in a new tab)</span></a>; these Terms apply to your use of the hosted service.</p>
        <p>Job listings, company names and logos, and other third-party material belong to their owners and are shown only to help you find the original listing. Place data comes from GeoNames under the Creative Commons Attribution 4.0 licence. Product names such as NVIDIA, Nemotron, Nebius, Tavily, Greenhouse and Lever are trademarks of their owners, and their use here does not imply endorsement.</p>
      </>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-party content and links',
    content: (
      <p>Listings and links lead to websites and services we do not own or control. They may be inaccurate, out of date, filled or removed, and we are not responsible for their content, their terms or what they do with your information. Posting dates are read from the listing or its source on a best-effort basis. Verify details with the employer before acting on them.</p>
    ),
  },
  {
    id: 'ai-content',
    title: 'AI-generated content',
    content: (
      <>
        <p>Some features use AI models to explain how a listing fits your profile, to extract details from a resume, and to draft cover letters. AI-generated content:</p>
        <ul>
          <li>can be inaccurate, incomplete, generic or out of date, and may contain statements that are not true of you or of the employer;</li>
          <li>is a draft or suggestion, not professional career, legal or financial advice; and</li>
          <li>never changes the match percentage, which comes from a separate, keyword-based calculation and is not a prediction of whether you will be hired.</li>
        </ul>
        <p>You are responsible for reading, correcting and approving anything before you use or send it. Check every fact, number and claim in a generated letter, fill in or remove any [placeholders], and do not submit statements about yourself that are untrue.</p>
      </>
    ),
  },
  {
    id: 'availability',
    title: 'Availability and changes',
    content: <p>We work to keep CareerPilot available, but it may be slow, limited or unavailable at times, for example because of maintenance, usage limits or problems at a provider we rely on. We may change, suspend or end features, or the whole service, at any time. Because your data is kept on your device, exporting a backup from time to time protects you against any such change.</p>,
  },
  {
    id: 'warranty',
    title: 'Disclaimer of warranties',
    content: <p>The service is provided “as is” and “as available”. To the fullest extent permitted by law, we make no promises that it will be uninterrupted, error-free or secure, or that listings, matches or generated content will be accurate, complete or suitable for your purposes.</p>,
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    content: (
      <>
        <p>To the fullest extent permitted by law, CareerPilot and the people who build and run it will not be liable for any indirect, incidental, special, consequential or punitive loss, or for lost opportunities, income, data or reputation, arising from your use of, or inability to use, the service. This includes loss caused by an inaccurate listing, a mistaken match, AI-generated content, or a missed deadline.</p>
        <p>Our total liability for any claim relating to the service is limited to the amount you paid us for it in the 12 months before the claim. While the service is provided without charge, that amount is zero.</p>
        <p>Nothing in these Terms excludes or limits liability that cannot be excluded or limited by law, or any rights you have as a consumer under mandatory local law.</p>
      </>
    ),
  },
  {
    id: 'ending',
    title: 'Ending your use',
    content: <p>You can stop using CareerPilot at any time and delete your data from this device using the controls on the <Link to={PAGE_PATHS.privacy}>Privacy Policy</Link> page. We may suspend or restrict access if you break these Terms or if your use puts the service or others at risk.</p>,
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    content: <p>We may update these Terms as the service changes. The “Last updated” date above shows the latest version. If you keep using CareerPilot after a change takes effect, you accept the updated Terms. If a change is significant, we will say so clearly in the application.</p>,
  },
  {
    id: 'contact',
    title: 'Contact us',
    content: <p>Questions about these Terms can be sent through the project’s <a href={CONTACT_URL} target="_blank" rel="noreferrer">issue tracker on GitHub<span className="sr-only"> (opens in a new tab)</span></a>. Issues there are public, so please do not include personal details.</p>,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      page="terms"
      eyebrow="TERMS OF SERVICE"
      title="Terms of Service"
      lead="These terms set out the rules for using CareerPilot Job Radar: what you can expect from the service, what we expect from you, and the limits of what a job-search tool can promise."
      summary={{
        title: 'The short version',
        content: (
          <ul>
            <li>CareerPilot helps you search, organise and draft. It does not apply for you or guarantee any result.</li>
            <li>Your data is kept on your device, so you are responsible for your backups.</li>
            <li>Please use the service fairly and do not misrepresent yourself to employers.</li>
            <li>AI output can be wrong. Check every statement before you use or send it.</li>
          </ul>
        ),
      }}
      sections={SECTIONS}
    />
  );
}
