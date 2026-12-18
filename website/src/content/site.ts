/**
 * Public site facts for nextmunday.com.
 * Do not add fees here. Playbook rates are planning bands and are not confirmed for publication.
 */

export const contactEmail = 'hello@nextmunday.com';
export const linkedInUrl = 'https://www.linkedin.com/company/nextmunday/';
export const linkedInJobsUrl = 'https://www.linkedin.com/company/nextmunday/jobs/';
export const siteUrl = 'https://nextmunday.com';

export function contactHref(subject: string): string {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
}

export const scorecardHref = contactHref('Request a Data Ownership Scorecard');
export const discoveryHref = contactHref('Schedule a discovery call with NextMunday');

export const navItems = [
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Approach', href: '/#approach' },
  { label: 'About', href: '/about' },
] as const;

export type Offering = {
  id: string;
  step: string;
  title: string;
  duration: string;
  summary: string;
  outcomes: string[];
  note?: string;
  subject: string;
};

export const offerings: Offering[] = [
  {
    id: 'scorecard',
    step: 'Entry assessment',
    title: 'Data Ownership Scorecard',
    duration: '1–2 weeks',
    summary:
      'A fixed-scope starting point. NextMunday grades how well your organization owns and can control its data, then walks leadership through the result.',
    outcomes: [
      'A 0–100 data ownership and privacy grade',
      'The top 10 prioritized risks, in plain language',
      'A Scorecard report',
      'A 60-minute executive readout',
    ],
    note:
      'The Scorecard is a lightweight, non-invasive assessment. It is not a penetration test, a free help-desk checkup, a certification, or an insurance guarantee.',
    subject: 'Request a Data Ownership Scorecard',
  },
  {
    id: 'discovery',
    step: 'Phase 1',
    title: 'Discovery & Assessment',
    duration: '2–4 weeks',
    summary:
      'A full look at how the business actually runs on technology: systems, SaaS, identities, backups, and the privacy and security obligations that apply.',
    outcomes: [
      'Current-state architecture and a SaaS inventory',
      'Identity, privilege, and backup spot-checks',
      'A NIST CSF 2.0 and privacy risk register',
      'A compliance applicability map',
      'An executive briefing with 90-day quick wins',
    ],
    note:
      'Phase 1 is deeper than the Scorecard. It is still an assessment, not a penetration test or a certification audit.',
    subject: 'Request Phase 1: Discovery and Assessment',
  },
  {
    id: 'architecture',
    step: 'Phase 2',
    title: 'Architecture & Definition',
    duration: '4–8 weeks',
    summary:
      'Turns the assessment into decisions leadership can fund: a roadmap, a target architecture, and stack options that keep an exit path open.',
    outcomes: [
      'A 12–24 month technology roadmap',
      'Target-state architecture diagrams',
      'Build-versus-buy recommendations, including sovereign, hybrid, and open-source options',
      'Vendor and data-processing agreement review',
      'A migration runbook outline',
    ],
    subject: 'Request Phase 2: Architecture and Definition',
  },
  {
    id: 'cybersecurity',
    step: 'Phase 3',
    title: 'Cybersecurity & Compliance',
    duration: '6–16 weeks',
    summary:
      'Practical hardening at SME scale, aimed at the controls insurers, customers, and auditors ask to see — without a black-box stack.',
    outcomes: [
      'Zero-trust foundations: MFA, conditional access, ZTNA, EDR, encryption, and backup and disaster recovery',
      'A NIST CSF 2.0 control baseline',
      'Compliance readiness and evidence packs for HIPAA, SOC 2, CMMC, PCI DSS 4.0, and state privacy laws, as they apply',
      'An incident response playbook',
      'A tabletop exercise',
    ],
    note:
      'This work prepares evidence and controls. NextMunday does not issue a certification or an audit opinion. Independent assessors still perform formal audits.',
    subject: 'Request Phase 3: Cybersecurity and Compliance',
  },
  {
    id: 'ongoing',
    step: 'Retainer / ongoing',
    title: 'Fractional CTO, vCISO & Managed Security',
    duration: 'Ongoing',
    summary:
      'Stay-in leadership after the project work: strategy, risk reporting, and detection, so the roadmap does not stall between audits.',
    outcomes: [
      'Fractional CTO strategy and vendor oversight',
      'vCISO risk, policy, and board and insurer reporting',
      'Managed security and managed detection and response (MSS/MDR)',
      'Quarterly assessments',
      'Security awareness training',
    ],
    note:
      'Hours, coverage, and response expectations are defined in a separate agreement. An engagement is not an implied 24×7 security operations center.',
    subject: 'Discuss ongoing Fractional CTO, vCISO, or managed security',
  },
];

export const painPoints = [
  {
    title: 'Where does our data live?',
    body: 'Systems and SaaS accumulate without a map of residency, classification, or retention.',
  },
  {
    title: 'Who can access it?',
    body: 'Shared accounts, leftover access, and no single owner for identity and privilege.',
  },
  {
    title: 'Can we leave this vendor?',
    body: 'Contracts, encryption keys, and exports are unclear, so the stack is rented rather than owned.',
  },
  {
    title: 'Tickets without a roadmap',
    body: 'A commodity MSP can close tickets. It does not give you a technology strategy or an architecture.',
  },
  {
    title: 'Insurance and customer reviews',
    body: 'Renewals and enterprise questionnaires ask for MFA, endpoint detection, backups, and a written incident plan.',
  },
  {
    title: 'Overlapping obligations',
    body: 'HIPAA, SOC 2, CMMC, PCI DSS 4.0, GDPR, and state privacy laws get treated as separate projects instead of one control baseline.',
  },
];

export const verticals = [
  {
    title: 'Healthcare practices & clinics',
    body: 'Protected health information, business associate agreements, and ransomware exposure. Readiness work is framed around HIPAA and state privacy laws.',
  },
  {
    title: 'Legal & professional services',
    body: 'Client confidentiality, privilege, and the practical side of e-discovery. Larger firms often also face SOC 2 and state privacy expectations.',
  },
  {
    title: 'Financial advisory, RIAs & accounting',
    body: 'Personal data, fiduciary duty, and vendor diligence. Controls are mapped with SOC 2, state privacy, and GLBA-adjacent expectations in view.',
  },
  {
    title: 'Defense-supply-chain manufacturing',
    body: 'Flow-downs from primes and the Department of Defense. Architecture and controls are planned against CMMC and NIST SP 800-171.',
  },
  {
    title: 'B2B and SaaS SMEs',
    body: 'Customer trust and enterprise deal reviews. Applicable work includes SOC 2, state privacy laws, GDPR, and PCI DSS 4.0 when card data is in scope.',
  },
];

export const approachSteps = [
  {
    title: 'See what you own',
    description:
      'Start with the Data Ownership Scorecard or Phase 1 Discovery. The first job is a straight answer on data location, access, and vendor exit — before anyone sells a new platform.',
  },
  {
    title: 'Choose a stack you can leave',
    description:
      'Phase 2 sets a 12–24 month roadmap and a target architecture. Every major choice is weighed as build versus buy, with sovereign, hybrid, and open-source options next to commercial ones.',
  },
  {
    title: 'Harden for the reviews you actually face',
    description:
      'Phase 3 puts in practical zero-trust controls and gathers evidence for the frameworks that apply to your firm. It prepares you for insurers and assessors. It does not replace them.',
  },
  {
    title: 'Keep a leader on the account',
    description:
      'Fractional CTO, vCISO, and managed security carry the roadmap, the vendor oversight, and the reporting after the project ends.',
  },
];

export const faqs = [
  {
    id: 'who',
    question: 'Who is NextMunday for?',
    answer:
      'Small and mid-sized organizations of about 15 to 250 employees that handle sensitive or regulated data and do not have a full-time CTO or CISO. The usual buyers are owners, managing partners, COOs, CFOs, and practice administrators.',
  },
  {
    id: 'scorecard',
    question: 'What do we receive from a Data Ownership Scorecard?',
    answer:
      'A fixed-scope assessment, typically one to two weeks. You get a 0–100 data ownership and privacy grade, the top 10 prioritized risks, a Scorecard report, and a 60-minute executive readout. It is a starting point. It is not a penetration test, a certification, or a promise that an insurer will renew.',
  },
  {
    id: 'skip',
    question: 'Do we have to start at the beginning?',
    answer:
      'No. The usual path is Scorecard or Phase 1, then Architecture, then Cybersecurity and Compliance, then an ongoing retainer. If an architecture already exists, Phase 3 can focus on hardening. Ongoing fractional CTO or vCISO support can also be discussed when a shorter engagement shows the need.',
  },
  {
    id: 'msp',
    question: 'Do you replace our MSP?',
    answer:
      'No. A managed service provider is a fit for day-to-day tickets. NextMunday provides the strategy, the architecture, the data-ownership decisions, and the security and compliance program those tickets should follow. We work with your MSP when you have one.',
  },
  {
    id: 'lock-in',
    question: 'Will you move us onto one vendor’s cloud?',
    answer:
      'The practice evaluates sovereign, hybrid, and open-source options alongside commercial products, and reviews vendor terms and data-processing agreements for residency and exit. The goal is a stack you can explain and leave.',
  },
  {
    id: 'certification',
    question: 'Are you certified, and do you certify clients?',
    answer:
      'NextMunday does not claim a SOC 2 certification, or any other attestation, for itself. An engagement produces readiness, a control baseline, and evidence. It is not an audit opinion. Formal certifications stay with an independent assessor.',
  },
  {
    id: 'price',
    question: 'What does an engagement cost?',
    answer:
      'Scope, outcomes, and timeline are set in a statement of work after a conversation. This site does not list fees. Email hello@nextmunday.com to request a Data Ownership Scorecard or to schedule a discovery call.',
  },
];
