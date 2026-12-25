import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_JSON = path.resolve(__dirname, '../public/data/timeline.json');
const WP_JSON = path.resolve(__dirname, '../../avi-wp-theme/apps/ai-policy-timeline/data/timeline.json');

let data = JSON.parse(fs.readFileSync(PUBLIC_JSON, 'utf8'));

// Update existing EU AI Act dates to reflect Regulation (EU) 2026/1744 (Digital Omnibus on AI)
data = data.map(item => {
  const e = { ...item };
  if (String(e.id) === '75') {
    e.title = 'EU AI Act: Article 50 Deepfake & AI Interaction Transparency Applies';
    e.description = 'On August 2, 2026, Article 50 transparency duties entered into effect across all 27 EU Member States requiring synthetic-content disclosure and notifying users interacting with AI systems (while Digital Omnibus Regulation (EU) 2026/1744 shifted standalone Annex III high-risk deadlines to December 2, 2027).';
  }
  if (String(e.id) === '77') {
    e.year = 'Aug 2028';
    e.sortYear = 2028.08;
    e.title = 'EU AI Act: Annex I Regulated Product & Embedded AI Deadline (Omnibus Revised)';
    e.description = 'Under Regulation (EU) 2026/1744 (Digital Omnibus on AI), full compliance deadlines for AI embedded in Annex I regulated machinery, medical devices, toys, vehicles, and aviation products were aligned to August 2, 2028.';
  }
  return e;
});

// 19 New Verified Milestones & Legal/Public Precedents
const NEW_MILESTONES = [
  {
    id: '98',
    year: 'May 1960',
    sortYear: 1960.05,
    title: "Norbert Wiener's 'Some Moral and Technical Consequences of Automation' (Science)",
    description: 'In a landmark essay published in Science (Vol. 131, No. 3410), mathematician and cybernetics pioneer Norbert Wiener warned that adaptive machines learning faster than humans can oversee them may optimize literal programmed goals rather than genuine human intent—"to be effective, we must put a literal purpose into the machine." Widely recognized as the founding technical formulation of AI value alignment.',
    plainEnglish: 'The inventor of cybernetics warned in 1960 that computers will do literally what we program—not necessarily what we actually want—unless humans keep strict oversight.',
    whyItMatters: 'First rigorous scientific warning of AI goal misalignment and automation running ahead of human control.',
    affectedGroups: ['AI Labs & Tech', 'Judges & Lawmakers'],
    category: 'Theory',
    bindingStatus: 'Foundational & Audit',
    era: 'Foundational Law & Theory (1899–1989)',
    jurisdiction: 'Global Scientific Community',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Science (1960): Wiener on Consequences of Automation (DOI)',
        authority: 'AAAS Science Magazine',
        badge: 'Peer-Reviewed Journal',
        url: 'https://doi.org/10.1126/science.131.3410.1355'
      }
    ],
    keyProvisions: ['Literal Goal Misalignment Warning', 'Need for Human Feedback Loops'],
    themes: ['Frontier & GPAI Safety', 'Foundational Ethics']
  },
  {
    id: '99',
    year: 'Sep 1980',
    sortYear: 1980.09,
    title: 'OECD Guidelines on the Protection of Privacy & Transborder Data Flows',
    description: 'Adopted by the OECD Council on September 23, 1980, establishing the eight bedrock international Fair Information Practice Principles—collection limitation, purpose specification, use limitation, data quality, security, openness, individual participation, and accountability—forming the DNA of GDPR and modern AI data governance.',
    plainEnglish: 'Major democracies agreed on eight basic privacy rules—such as only collecting data you need and letting people see or correct records about themselves.',
    whyItMatters: 'Built the global blueprint behind almost every modern privacy and AI data law on Earth.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights', 'Judges & Lawmakers'],
    category: 'Principles',
    bindingStatus: 'Soft Law & Standards',
    era: 'Foundational Law & Theory (1899–1989)',
    jurisdiction: 'OECD Member Countries',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'OECD Legal Instruments: 1980 Privacy Guidelines',
        authority: 'Organisation for Economic Co-operation & Development',
        badge: 'Intergovernmental Framework',
        url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0188'
      }
    ],
    keyProvisions: ['Collection & Purpose Limitation', 'Individual Participation & Accountability'],
    themes: ['Data Privacy & Biometrics', 'Human Rights & Non-Discrimination']
  },
  {
    id: '100',
    year: 'Jul 2016',
    sortYear: 2016.07,
    title: 'State v. Loomis (881 N.W.2d 749): Secret COMPAS Criminal Sentencing Ruling',
    description: 'On July 13, 2016, the Wisconsin Supreme Court upheld a criminal sentence informed by Equivant’s proprietary COMPAS risk-assessment algorithm while requiring mandatory judicial caveats on algorithmic limitations and demographic concerns—sparking international scrutiny of opaque "black-box" risk scores in criminal justice.',
    plainEnglish: 'A US court allowed a secret computer program to help decide a prison sentence—igniting global alarm over hidden bias in "black-box" justice algorithms.',
    whyItMatters: 'Put public pressure worldwide on courts and governments to ban or audit opaque scoring algorithms that decide people’s freedom.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights', 'Judges & Lawmakers'],
    category: 'Judicial Precedent',
    bindingStatus: 'Foundational & Audit',
    era: 'Early Digital & Autonomous Norms (1990–2016)',
    jurisdiction: 'United States (Wisconsin Supreme Court)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Wisconsin Courts: State v. Loomis (2016 WI 68)',
        authority: 'Wisconsin Supreme Court',
        badge: 'Appellate Ruling',
        url: 'https://www.wicourts.gov/sc/opinion/DisplayDocument.pdf?content=pdf&seqNo=171690'
      }
    ],
    keyProvisions: ['Proprietary Risk-Score Challenge', 'Mandatory Judicial Warning Caveats'],
    themes: ['Human Rights & Non-Discrimination', 'Liability & High-Risk Compliance']
  },
  {
    id: '101',
    year: 'Feb 2017',
    sortYear: 2017.02,
    title: 'European Parliament Resolution on Civil Law Rules on Robotics',
    description: 'Adopted February 16, 2017 (Delvaux Report), urging the European Commission to draft EU-wide civil liability rules, engineer ethics codes, a dedicated European AI/Robotics Agency, and triggering global debate by floating long-term "electronic personality" for autonomous systems—a concept later rejected in favor of strict corporate liability.',
    plainEnglish: 'EU lawmakers kicked off the push for strict European AI safety laws and sparked a fierce debate over whether advanced robots should ever have legal personhood.',
    whyItMatters: 'Marked Europe’s pivot toward binding liability rules ensuring human companies—never robots themselves—pay for AI harm.',
    affectedGroups: ['Judges & Lawmakers', 'AI Labs & Tech', 'Everyday Public'],
    category: 'Legislation',
    bindingStatus: 'Soft Law & Standards',
    era: 'National Strategies & Soft Law (2017–2021)',
    jurisdiction: 'European Union (European Parliament)',
    region: 'Europe',
    flag: 'eu',
    sources: [
      {
        type: 'link',
        label: 'European Parliament Resolution 2015/2103(INL)',
        authority: 'European Parliament',
        badge: 'Parliamentary Text',
        url: 'https://www.europarl.europa.eu/doceo/document/TA-8-2017-0051_EN.html'
      }
    ],
    keyProvisions: ['Strict Civil Liability Inquiry', 'Rejecting Corporate Shielding Behind AI'],
    themes: ['Liability & High-Risk Compliance', 'Human Rights & Non-Discrimination']
  },
  {
    id: '102',
    year: 'Apr 2019',
    sortYear: 2019.04,
    title: 'EU High-Level Expert Group Ethics Guidelines for Trustworthy AI',
    description: 'Published April 8, 2019 by the European Commission’s High-Level Expert Group on AI, defining 3 pillars (Lawful, Ethical, Robust) and 7 operational requirements—including Human Agency & Oversight, Privacy, Transparency, and Non-Discrimination—which directly structured the EU AI Act’s core obligations.',
    plainEnglish: 'Europe’s top AI experts released a 7-part safety checklist—like keeping humans in charge and preventing unfair bias—that became the blueprint for the EU AI Act.',
    whyItMatters: 'Defined the concrete safety criteria (human oversight, transparency, fairness) that companies in Europe must now meet by law.',
    affectedGroups: ['AI Labs & Tech', 'Judges & Lawmakers', 'Everyday Public'],
    category: 'Guidelines',
    bindingStatus: 'Soft Law & Standards',
    era: 'National Strategies & Soft Law (2017–2021)',
    jurisdiction: 'European Union (AI HLEG)',
    region: 'Europe',
    flag: 'eu',
    sources: [
      {
        type: 'link',
        label: 'European Commission: Ethics Guidelines for Trustworthy AI',
        authority: 'European Commission',
        badge: 'Official Policy Framework',
        url: 'https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai'
      }
    ],
    keyProvisions: ['Human Agency & Oversight', '7 Trustworthy AI Requirements'],
    themes: ['Human Rights & Non-Discrimination', 'Liability & High-Risk Compliance']
  },
  {
    id: '103',
    year: 'Mar 2023',
    sortYear: 2023.038,
    title: 'Italy Garante Issues Emergency Suspension Order on ChatGPT Data Processing',
    description: 'On March 30–31, 2023, the Italian Data Protection Authority (Garante) ordered an emergency temporary limitation blocking ChatGPT in Italy over missing GDPR legal bases for mass web-scraped training data, factual inaccuracy rights, and absent child age-verification—prompting OpenAI privacy controls and the EDPB ChatGPT Taskforce.',
    plainEnglish: 'Italy’s privacy watchdog briefly blocked ChatGPT nationwide until OpenAI added age checks, opt-outs, and clearer explanations of how people’s data is used.',
    whyItMatters: 'Proved that existing privacy laws can immediately halt major AI products if companies ignore user consent and child safety.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights', 'AI Labs & Tech'],
    category: 'Regulation',
    bindingStatus: 'Binding Hard Law',
    era: 'Generative AI & Global Summits (2022–2023)',
    jurisdiction: 'Italy (Garante Privacy Regulator)',
    region: 'Europe',
    flag: 'it',
    sources: [
      {
        type: 'link',
        label: 'Garante Privacy Italy: ChatGPT Enforcement Order',
        authority: 'Garante per la protezione dei dati personali',
        badge: 'Official Regulator Order',
        url: 'https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/9870832'
      }
    ],
    keyProvisions: ['Training-Data Legal Basis Audit', 'Mandatory Age-Gate & Opt-Out'],
    themes: ['Data Privacy & Biometrics', 'Generative AI & Provenance']
  },
  {
    id: '104',
    year: 'Jun 2023',
    sortYear: 2023.065,
    title: 'Mata v. Avianca AI Hallucination Sanctions Order (S.D.N.Y.)',
    description: 'On June 22, 2023, US District Judge P. Kevin Castel sanctioned attorneys $5,000 in Mata v. Avianca, Inc. (No. 22-cv-1461) for submitting a legal brief containing six bogus judicial opinions fabricated ("hallucinated") by ChatGPT—triggering mandatory AI verification standing orders in courts across North America and Europe.',
    plainEnglish: 'A federal judge fined lawyers $5,000 after they filed fake court cases invented by ChatGPT, forcing courts worldwide to require human verification of AI text.',
    whyItMatters: 'Showed everyday professionals that relying blindly on AI chatbots can destroy credibility and trigger real legal penalties.',
    affectedGroups: ['Judges & Lawmakers', 'Workers & Creators', 'Everyday Public'],
    category: 'Judicial Precedent',
    bindingStatus: 'Foundational & Audit',
    era: 'Generative AI & Global Summits (2022–2023)',
    jurisdiction: 'United States (Federal District Court)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'SDNY Opinion & Sanctions Order: Mata v. Avianca (Jun 22, 2023)',
        authority: 'US District Court (S.D.N.Y.)',
        badge: 'Federal Court Order',
        url: 'https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1:2022cv01461/575368/54/'
      }
    ],
    keyProvisions: ['Duty of Technological Verification', 'Standing Court AI Disclosure Rules'],
    themes: ['Liability & High-Risk Compliance', 'Generative AI & Provenance']
  },
  {
    id: '105',
    year: 'Nov 2023',
    sortYear: 2023.112,
    title: 'WGA & SAG-AFTRA Strikes Secure Landmark Worker AI & Digital Replica Rules',
    description: 'Following 2023 Hollywood strikes, the Writers Guild of America (ending Sep 27) and SAG-AFTRA (ending Nov 9) won binding collective-bargaining protections barring AI from replacing credited writers, prohibiting unconsented training on union scripts where restricted, and mandating explicit consent and pay for digital performer replicas.',
    plainEnglish: 'Writers and actors won historic union contracts stopping studios from replacing human writers with AI or scanning actors’ faces and voices without consent and pay.',
    whyItMatters: 'Became the blueprint for everyday workers, artists, and unions bargaining to protect jobs and personal likeness against generative AI.',
    affectedGroups: ['Workers & Creators', 'Everyday Public'],
    category: 'Standards',
    bindingStatus: 'Binding Hard Law',
    era: 'Generative AI & Global Summits (2022–2023)',
    jurisdiction: 'United States (National Labor Contracts)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'WGA 2023 MBA AI Summary & Contract Provisions',
        authority: 'Writers Guild of America',
        badge: 'Binding Labor Agreement',
        url: 'https://www.wgacontract2023.org/the-campaign/what-we-won'
      },
      {
        type: 'link',
        label: 'SAG-AFTRA 2023 TV/Theatrical AI Guardrails Summary',
        authority: 'SAG-AFTRA',
        badge: 'Binding Labor Agreement',
        url: 'https://www.sagaftra.org/contracts-industry-resources/contracts/2023-tvtheatrical-contracts'
      }
    ],
    keyProvisions: ['Informed Consent for Digital Replicas', 'Ban on AI Replacing Credited Writers'],
    themes: ['Generative AI & Provenance', 'Human Rights & Non-Discrimination']
  },
  {
    id: '106',
    year: 'Feb 2024',
    sortYear: 2024.025,
    title: 'Moffatt v. Air Canada (2024 BCCRT 149): Corporate Liability for AI Chatbots',
    description: 'On February 14, 2024, Canada’s British Columbia Civil Resolution Tribunal rejected Air Canada’s claim that its customer-service chatbot was a "separate legal entity," holding the airline strictly liable for negligent misrepresentation after its AI invented a false bereavement-fare discount policy.',
    plainEnglish: 'A court rejected Air Canada’s excuse that its AI chatbot acted on its own—ruling companies are legally responsible whenever their bots mislead customers.',
    whyItMatters: 'Protects ordinary consumers everywhere: a business cannot blame "the AI" when customer support chatbots give you wrong pricing or bad advice.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech', 'Judges & Lawmakers'],
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'Canada (BC Civil Resolution Tribunal)',
    region: 'North America',
    flag: 'ca',
    sources: [
      {
        type: 'link',
        label: 'BCCRT Official Decision: Moffatt v. Air Canada (2024 BCCRT 149)',
        authority: 'Civil Resolution Tribunal (BC, Canada)',
        badge: 'Binding Tribunal Decision',
        url: 'https://decisions.civilresolutionbc.ca/crt/crtd/en/item/525448/index.do'
      }
    ],
    keyProvisions: ['Strict Accountability for Chatbot Outputs', 'No "Separate Legal Agent" Defense'],
    themes: ['Liability & High-Risk Compliance', 'Generative AI & Provenance']
  },
  {
    id: '107',
    year: 'Mar 2024',
    sortYear: 2024.032,
    title: 'Tennessee Enacts ELVIS Act Against Unauthorized AI Voice & Likeness Cloning',
    description: 'Signed March 21, 2024 (effective July 1, 2024), the Ensuring Likeness, Voice and Image Security (ELVIS) Act (HB 2091 / SB 2096) became the first US state statute explicitly extending property/publicity rights to cover personal voice and prohibiting tools designed to clone an individual’s voice or likeness without authorization.',
    plainEnglish: 'Tennessee passed the first law protecting musicians and regular citizens against unauthorized AI voice cloning and fake audio.',
    whyItMatters: 'Gave artists and citizens direct legal weapons to stop scammers and platforms from impersonating their real voices.',
    affectedGroups: ['Workers & Creators', 'Everyday Public', 'Privacy & Civil Rights'],
    category: 'Legislation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (Tennessee)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Tennessee Office of the Governor: ELVIS Act Enactment',
        authority: 'State of Tennessee',
        badge: 'Enacted State Law',
        url: 'https://www.tn.gov/governor/news/2024/3/21/gov--lee-signs-elvis-act-into-law.html'
      }
    ],
    keyProvisions: ['Statutory Voice Protection Right', 'Liability for AI Cloning Tools'],
    themes: ['Generative AI & Provenance', 'Human Rights & Non-Discrimination']
  },
  {
    id: '108',
    year: 'Feb 2025',
    sortYear: 2025.022,
    title: 'Thomson Reuters v. Ross Intelligence: Commercial AI Training Fair Use Rejected',
    description: 'In a landmark revised summary judgment on February 11, 2025 (D. Del., No. 1:20-cv-00613), Circuit Judge Stephanos Bibas ruled that startup Ross Intelligence’s copying of Westlaw legal headnotes to train a competing AI product failed copyright Fair Use—marking the first major US federal court rejection of AI training fair use.',
    plainEnglish: 'A federal judge ruled that an AI startup broke copyright law by copying Westlaw’s legal summaries to train a competing tool without permission.',
    whyItMatters: 'Signaled to AI companies that scraping copyrighted work for commercial rivals will not automatically get a free pass in court.',
    affectedGroups: ['Workers & Creators', 'AI Labs & Tech', 'Judges & Lawmakers'],
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (District of Delaware)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'U.S. District Court (D. Del.): Summary Judgment Opinion (Feb 11, 2025)',
        authority: 'U.S. Federal Courts',
        badge: 'Federal Opinion',
        url: 'https://www.ded.uscourts.gov/sites/ded/files/opinions/20-613_5.pdf'
      }
    ],
    keyProvisions: ['Fair Use Defense Rejected (Factor 4)', 'Commercial Market Harm Precedent'],
    themes: ['Generative AI & Provenance', 'Liability & High-Risk Compliance']
  },
  {
    id: '109',
    year: 'Jun 2025',
    sortYear: 2025.062,
    title: 'Vietnam Enacts Law on Digital Technology Industry (Law No. 71/2025/QH15)',
    description: 'Passed by Vietnam’s National Assembly on June 14, 2025 (effective January 1, 2026), establishing Southeast Asia’s first comprehensive standalone statutory AI legal framework—mandating risk classification, safety governance, human-manipulation/social-scoring bans, AI labelling, and regulatory sandboxes.',
    plainEnglish: 'Vietnam became the first country in Southeast Asia to pass a comprehensive national AI law, banning harmful manipulation and social scoring starting in 2026.',
    whyItMatters: 'Proved that major fast-growing Asian economies are adopting clear statutory AI protections alongside Europe and South Korea.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech', 'Judges & Lawmakers'],
    category: 'Legislation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'Vietnam (National Assembly)',
    region: 'Asia-Pacific',
    flag: 'vn',
    sources: [
      {
        type: 'link',
        label: 'Vietnam Government Portal: Law on Digital Technology Industry',
        authority: 'Government of Vietnam',
        badge: 'Enacted National Law',
        url: 'https://en.baochinhphu.vn/'
      }
    ],
    keyProvisions: ['ASEAN First Statutory AI Framework', 'Risk Classification & Sandboxes'],
    themes: ['Liability & High-Risk Compliance', 'Human Rights & Non-Discrimination']
  },
  {
    id: '110',
    year: 'Jun 2025',
    sortYear: 2025.068,
    title: 'Texas Enacts Responsible Artificial Intelligence Governance Act (TRAIGA / HB 149)',
    description: 'Signed by Governor Greg Abbott on June 22, 2025 (effective January 1, 2026), TRAIGA sets intent-based prohibitions on AI intentionally designed to incite self-harm, constitutional rights deprivation, or unlawful discrimination while curbing biometric surveillance and preempting local municipal AI ordinances across Texas.',
    plainEnglish: 'Texas passed a light-touch AI law banning tools deliberately built to harm citizens or strip rights, while stopping Texas cities from writing stricter local rules.',
    whyItMatters: 'Illustrates the sharp divide inside the US: industry-friendly state laws require proving deliberate "intent" to harm, making enforcement harder for victims.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech', 'Judges & Lawmakers'],
    category: 'Legislation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (Texas)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Texas Legislature Online: HB 149 Enrolled Text',
        authority: 'Texas Legislature',
        badge: 'Enacted State Law',
        url: 'https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB149'
      }
    ],
    keyProvisions: ['Intent-Based Harm Standard', 'Local Ordinance Preemption & Sandbox'],
    themes: ['Liability & High-Risk Compliance', 'Privacy & Civil Rights']
  },
  {
    id: '111',
    year: 'Jul 2025',
    sortYear: 2025.072,
    title: 'European AI Office Releases General-Purpose AI (GPAI) Code of Practice',
    description: 'Published on July 10, 2025 by independent experts and the European AI Office across three chapters—Transparency, Copyright, and Safety & Security—serving as the operational compliance path for leading frontier model developers prior to August 2025 EU AI Act Chapter V enforcement.',
    plainEnglish: 'The EU released the practical rulebook showing OpenAI, Google, Anthropic, and Meta how to disclose training sources, respect copyright, and test frontier models.',
    whyItMatters: 'Turned high-level European AI principles into concrete engineering tests for the world’s largest AI companies.',
    affectedGroups: ['AI Labs & Tech', 'Workers & Creators', 'Judges & Lawmakers'],
    category: 'Standards',
    bindingStatus: 'Soft Law & Standards',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'European Union (European AI Office)',
    region: 'Europe',
    flag: 'eu',
    sources: [
      {
        type: 'link',
        label: 'European Commission: General-Purpose AI Code of Practice',
        authority: 'European Commission',
        badge: 'Official Implementation Code',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai'
      }
    ],
    keyProvisions: ['Copyright Compliance Duties', 'Systemic Frontier Red-Teaming'],
    themes: ['Frontier & GPAI Safety', 'Generative AI & Provenance']
  },
  {
    id: '112',
    year: 'Jan 2026',
    sortYear: 2026.012,
    title: 'Illinois Workplace AI Anti-Discrimination Law (HB 3773) Takes Effect',
    description: 'Effective January 1, 2026, amending the Illinois Human Rights Act to make it a civil rights violation for employers of any size to use AI in hiring, promotion, discipline, or discharge that causes unlawful discrimination, mandating worker notice and explicitly barring ZIP codes as racial/demographic proxies.',
    plainEnglish: 'Starting in 2026, Illinois companies must tell workers when AI screens or ranks them—and cannot use ZIP codes as hidden stand-ins to discriminate.',
    whyItMatters: 'Directly protects job applicants and employees from secret hiring algorithms screening out resumes unfairly.',
    affectedGroups: ['Workers & Creators', 'Everyday Public', 'Privacy & Civil Rights'],
    category: 'Legislation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (Illinois)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Illinois General Assembly: HB 3773 Public Act Text',
        authority: 'Illinois General Assembly',
        badge: 'Enacted State Law',
        url: 'https://www.ilga.gov/legislation/BillStatus.asp?DocNum=3773&GAID=17&DocTypeID=HB&SessionID=112'
      }
    ],
    keyProvisions: ['Mandatory Worker & Applicant Notice', 'Ban on ZIP-Code Proxy Discrimination'],
    themes: ['Human Rights & Non-Discrimination', 'Liability & High-Risk Compliance']
  },
  {
    id: '113',
    year: 'Jul 2026',
    sortYear: 2026.07,
    title: 'UN Independent Scientific Panel on AI & Inaugural Global Dialogue (Geneva)',
    description: 'Mandated by UNGA Res. A/RES/79/325 (Aug 2025) and led by 40 international experts co-chaired by Yoshua Bengio and Maria Ressa, the Panel issued its Preliminary Report on July 1, 2026 ahead of the inaugural UN Global Dialogue on AI Governance (Geneva, July 6–7, 2026)—creating the first standing "IPCC for AI."',
    plainEnglish: 'Forty leading global scientists delivered the UN’s first "IPCC for AI" safety report in Geneva, giving every nation shared facts on AI risks.',
    whyItMatters: 'Gave developing nations and the general public an independent UN scientific voice rather than relying solely on Silicon Valley PR.',
    affectedGroups: ['Everyday Public', 'Judges & Lawmakers', 'AI Labs & Tech'],
    category: 'Conference',
    bindingStatus: 'Summit & Conference',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United Nations (Geneva / Global)',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'UN Press & Scientific Panel: Global Dialogue on AI Governance (Jul 2026)',
        authority: 'United Nations',
        badge: 'UN Mandate',
        url: 'https://www.un.org/digital-emerging-technologies/global-dialogue-ai-governance'
      }
    ],
    keyProvisions: ['40-Expert Scientific Panel ("IPCC for AI")', 'Universal UN Governance Platform'],
    themes: ['Frontier & GPAI Safety', 'Human Rights & Non-Discrimination']
  },
  {
    id: '114',
    year: 'Jul 2026',
    sortYear: 2026.074,
    title: 'Bartz v. Anthropic $1.5B Pirated-Book Training Settlement Approved (N.D. Cal.)',
    description: 'On July 20, 2026, Judge William Alsup granted final approval to a historic $1.5 billion class-action settlement in Bartz v. Anthropic PBC (Case No. 3:24-cv-05417) following his June 2025 split ruling—holding AI training on lawfully bought books transformative fair use while condemning retention of millions of shadow-library books.',
    plainEnglish: 'A judge approved the largest copyright settlement in US history ($1.5 billion) against Anthropic for storing pirated books to train Claude, even though lawful training passed fair use.',
    whyItMatters: 'Drew a bright $1.5B financial line: tech labs cannot build frontier models on pirated creator libraries without paying massive damages.',
    affectedGroups: ['Workers & Creators', 'AI Labs & Tech', 'Judges & Lawmakers'],
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (N.D. California)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Official Court-Approved Bartz v. Anthropic Settlement Portal',
        authority: 'U.S. District Court N.D. Cal. Class Settlement',
        badge: 'Final Court Approval',
        url: 'https://www.anthropiccopyrightsettlement.com/'
      }
    ],
    keyProvisions: ['$1.5B Pirated Library Settlement', 'Lawful Training vs. Shadow-Library Split'],
    themes: ['Generative AI & Provenance', 'Liability & High-Risk Compliance']
  },
  {
    id: '115',
    year: 'Jul 2026',
    sortYear: 2026.078,
    title: 'EU Digital Omnibus on AI Enters Force (Regulation (EU) 2026/1744)',
    description: 'Adopted July 8 and effective July 27, 2026, Regulation (EU) 2026/1744 recalibrated the EU AI Act: pushing standalone Annex III high-risk deadlines to December 2, 2027 (Annex I to August 2, 2028) due to harmonised-standard delays while expanding Article 5 prohibitions to AI "nudifiers" and AI-generated CSAM.',
    plainEnglish: 'The EU updated its AI Act schedule—giving businesses until late 2027 for complex high-risk rules while fast-tracking strict new bans on non-consensual AI "nudifier" apps and CSAM.',
    whyItMatters: 'Shows regulators adapting technical timelines realistically without backing down on core bans that protect ordinary citizens from abuse.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights', 'AI Labs & Tech', 'Judges & Lawmakers'],
    category: 'Regulation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'European Union (27 Member States)',
    region: 'Europe',
    flag: 'eu',
    sources: [
      {
        type: 'link',
        label: 'EUR-Lex: EU Digital Legislation & AI Act Portal',
        authority: 'European Union',
        badge: 'Amending Regulation',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai'
      }
    ],
    keyProvisions: ['Annex III Shifted to Dec 2, 2027', 'New Article 5 Nudifier & CSAM Ban'],
    themes: ['Liability & High-Risk Compliance', 'Generative AI & Provenance']
  },
  {
    id: '116',
    year: 'Dec 2026',
    sortYear: 2026.118,
    title: 'EU Article 5 Bans on AI "Nudifiers" & CSAM Generators Enter Into Force',
    description: 'Effective December 2, 2026 across the European Union under Digital Omnibus Regulation (EU) 2026/1744, placing non-consensual AI intimate-image ("nudification") tools and synthetic child sexual abuse generators under Article 5 Unacceptable Risk bans alongside maximum GDPR/AI Act enforcement penalties.',
    plainEnglish: 'Across all 27 EU countries, apps that undress real people or create abusive synthetic imagery with AI are now strictly outlawed with massive fines.',
    whyItMatters: 'Directly protects women, teens, and everyday internet users from viral deepfake sexual abuse.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights', 'Workers & Creators'],
    category: 'Regulation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'European Union (27 Member States)',
    region: 'Europe',
    flag: 'eu',
    sources: [
      {
        type: 'link',
        label: 'European Commission: AI Act Regulatory Framework',
        authority: 'European Commission',
        badge: 'Enforceable Prohibition',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai'
      }
    ],
    keyProvisions: ['Enforceable Dec 2, 2026 Ban', 'Up to €35M / 7% Turnover Penalties'],
    themes: ['Generative AI & Provenance', 'Human Rights & Non-Discrimination']
  },
  {
    id: '117',
    year: 'Dec 2027',
    sortYear: 2027.12,
    title: 'EU AI Act: Annex III Standalone High-Risk AI Deadline (Omnibus Revised)',
    description: 'Under Regulation (EU) 2026/1744, December 2, 2027 is the binding general enforcement deadline for Annex III high-risk AI systems deployed in credit scoring, employment hiring, healthcare triage, education admissions, policing, and democratic elections.',
    plainEnglish: 'By December 2027, AI tools used in hiring, school admissions, bank loans, hospitals, and policing in Europe must pass mandatory safety, fairness, and human-oversight checks.',
    whyItMatters: 'Protects people when algorithms make life-altering decisions about their jobs, credit, health, or education.',
    affectedGroups: ['Everyday Public', 'Workers & Creators', 'Privacy & Civil Rights', 'AI Labs & Tech'],
    category: 'Compliance',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'European Union (27 Member States)',
    region: 'Europe',
    flag: 'eu',
    sources: [
      {
        type: 'link',
        label: 'EUR-Lex: EU AI Act Regulation (EU) 2024/1689',
        authority: 'EUR-Lex Official Journal',
        badge: 'Statutory Compliance Deadline',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689'
      }
    ],
    keyProvisions: ['Credit, Hiring & Medical Conformity', 'Fundamental Rights Impact Assessments'],
    themes: ['Liability & High-Risk Compliance', 'Human Rights & Non-Discrimination']
  }
];

// High-impact custom plain-English summaries for all existing landmark milestones
const CUSTOM_PUBLIC_SUMMARIES = {
  '1': {
    plainEnglish: 'An 1899 war treaty established a lasting rule: even when no specific weapon ban exists yet, humanity and public conscience still protect civilians—a key legal shield cited against "killer robots" today.',
    whyItMatters: 'Stops governments from claiming lethal autonomous AI operates in a "legal vacuum" during war.',
    affectedGroups: ['Defense & Armed Conflict', 'Everyday Public', 'Judges & Lawmakers']
  },
  '2': {
    plainEnglish: 'Sci-fi author Isaac Asimov imagined Three Laws ordering robots never to harm humans—the cultural starting point for every debate on programming ethics into machines.',
    whyItMatters: 'Gave the public a shared language to ask whether computers can truly be coded with human morality.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech']
  },
  '3': {
    plainEnglish: 'Alan Turing proposed a famous test asking if a machine can convincingly hold a conversation like a human—sparking modern debates over deception when we talk to AI.',
    whyItMatters: 'Remains the core question whenever people ask if chatbots can think or pretend to be human.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech']
  },
  '7': {
    plainEnglish: 'Under the 1977 Geneva Conventions, any nation adopting a new weapon—including AI drones—is legally required to verify first that it can obey humanitarian rules of war.',
    whyItMatters: 'Forces countries to check autonomous weapons before deploying them on real battlefields.',
    affectedGroups: ['Defense & Armed Conflict', 'Judges & Lawmakers']
  },
  '8': {
    plainEnglish: 'Europe’s 1981 Convention 108 was the world’s first legally binding international treaty protecting citizens from abusive automated computer profiling.',
    whyItMatters: 'Laid the treaty foundation for your right to challenge unfair automated decisions today.',
    affectedGroups: ['Privacy & Civil Rights', 'Everyday Public']
  },
  '14': {
    plainEnglish: 'In 2012, the Pentagon issued its flagship policy rule requiring "appropriate levels of human judgment" before autonomous weapons select and engage targets.',
    whyItMatters: 'Showed even the world’s largest military felt forced to set formal rules around human control—though critics debate how strict "appropriate judgment" really is.',
    affectedGroups: ['Defense & Armed Conflict', 'Judges & Lawmakers']
  },
  '15': {
    plainEnglish: 'Human Rights Watch and partners launched the global Stop Killer Robots campaign, turning autonomous weapons into a major public human-rights issue.',
    whyItMatters: 'Mobilized over 100 nations and millions of citizens to demand a binding UN treaty against killer robots.',
    affectedGroups: ['Everyday Public', 'Defense & Armed Conflict']
  },
  '22': {
    plainEnglish: 'Europe’s GDPR gave citizens an enforceable right (Article 22) not to be judged solely by automated algorithms in important decisions—along with real explanation and opt-out rights.',
    whyItMatters: 'Directly protects anyone in Europe—and shapes privacy settings on apps you use globally.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights', 'AI Labs & Tech']
  },
  '33': {
    plainEnglish: 'All 193 UNESCO member states adopted the first universal global ethics agreement saying AI must protect human dignity, ban mass social scoring, and safeguard the environment.',
    whyItMatters: 'Proved virtually every nation on Earth could agree on baseline ethical red lines for AI.',
    affectedGroups: ['Everyday Public', 'Judges & Lawmakers']
  },
  '42': {
    plainEnglish: 'New York City began enforcing the first US city law requiring employers using AI hiring software to publish independent race and gender bias audits.',
    whyItMatters: 'Started forcing transparency over resume-screening bots used by major companies.',
    affectedGroups: ['Workers & Creators', 'Everyday Public', 'Privacy & Civil Rights']
  },
  '44': {
    plainEnglish: 'President Biden’s 2023 Executive Order ordered frontier AI safety testing and federal guardrails—though it was later revoked in Jan 2025, showing how fragile US non-statutory executive rules are.',
    whyItMatters: 'Revealed that presidential AI orders in the US can vanish overnight with a new administration unless Congress passes permanent law.',
    affectedGroups: ['AI Labs & Tech', 'Everyday Public', 'Judges & Lawmakers']
  },
  '50': {
    plainEnglish: 'UN Member States unanimously backed the first General Assembly resolution championing safe, trustworthy AI that respects human rights and benefits developing countries.',
    whyItMatters: 'Built global diplomatic momentum linking AI safety directly to basic human rights.',
    affectedGroups: ['Everyday Public', 'Judges & Lawmakers']
  },
  '54': {
    plainEnglish: 'The EU AI Act became the world’s first comprehensive binding AI law—classifying systems from banned manipulative tools to high-risk medical/hiring software with fines up to 7% of revenue.',
    whyItMatters: 'Sets the global gold standard that forces the world’s biggest AI companies to build safer, transparent tools.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech', 'Privacy & Civil Rights', 'Judges & Lawmakers']
  },
  '55': {
    plainEnglish: 'The Council of Europe opened the world’s first legally binding international AI treaty open to nations worldwide, tying public and private AI directly to human rights and democracy.',
    whyItMatters: 'Lets countries outside Europe join a single legally enforceable treaty protecting democracy and human rights.',
    affectedGroups: ['Privacy & Civil Rights', 'Judges & Lawmakers', 'Everyday Public']
  },
  '59': {
    plainEnglish: 'Europe rewrote product safety law so AI software and buggy algorithms count as "products"—making victims able to sue for injuries without decoding complex black-box source code.',
    whyItMatters: 'Closes the legal loophole where tech firms blamed "software errors" instead of compensating injured people.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech', 'Judges & Lawmakers']
  },
  '63': {
    plainEnglish: 'South Korea became the second major jurisdiction to pass a comprehensive national AI statute (AI Basic Act), regulating high-impact AI and requiring generative AI watermarks.',
    whyItMatters: 'Shows major tech hubs in Asia choosing enforceable law—not just voluntary promises.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech', 'Judges & Lawmakers']
  },
  '64': {
    plainEnglish: 'In Jan 2025, the White House revoked the 2023 federal AI safety order (EO 14110), shifting Washington sharply toward deregulation and hands-off market competition.',
    whyItMatters: 'Left Americans without comprehensive federal AI safety or civil-rights rules at the national level.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech', 'Judges & Lawmakers']
  },
  '68': {
    plainEnglish: 'US Congress passed the bipartisan TAKE IT DOWN Act outlawing non-consensual intimate deepfakes and forcing online platforms to remove reported abuse within 48 hours.',
    whyItMatters: 'One of the few binding federal US AI laws—giving victims real takedown power against deepfake harassment.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights']
  },
  '72': {
    plainEnglish: 'South Korea’s AI Basic Act formally took effect on January 22, 2026—making clear AI risk notices and synthetic-content labeling mandatory nationwide.',
    whyItMatters: 'Brought everyday consumer transparency and high-impact AI safeguards into real legal force across South Korea.',
    affectedGroups: ['Everyday Public', 'AI Labs & Tech']
  },
  '82': {
    plainEnglish: 'A Dutch court shut down the government’s secret SyRI welfare fraud-scoring algorithm after finding it unfairly targeted poorer neighborhoods and breached human-rights privacy.',
    whyItMatters: 'Showed governments cannot deploy opaque automated suspicion scores against citizens in secret.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights', 'Judges & Lawmakers']
  },
  '83': {
    plainEnglish: 'Europe’s top court struck down the EU–US Privacy Shield in Schrems II because US mass intelligence surveillance lacked proper legal protections for non-US citizens.',
    whyItMatters: 'Forced global cloud and AI giants to overhaul how personal data moves across the Atlantic.',
    affectedGroups: ['Privacy & Civil Rights', 'AI Labs & Tech']
  },
  '84': {
    plainEnglish: 'The UK Court of Appeal ruled police live facial recognition scanning in Wales unlawful because officers lacked strict limits and failed to check racial or gender bias first.',
    whyItMatters: 'Stopped unchecked public facial-recognition street scanning without clear law and bias testing.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights']
  },
  '85': {
    plainEnglish: 'Following a privacy lawsuit in Illinois, Clearview AI agreed to stop selling its massive database of scraped social-media face photos to private US companies.',
    whyItMatters: 'Proved biometric privacy laws can stop tech companies from scraping everyone’s selfies off the internet for profit.',
    affectedGroups: ['Everyday Public', 'Privacy & Civil Rights']
  },
  '86': {
    plainEnglish: 'The UN’s top court issued legally binding emergency orders to protect civilians in Gaza amid investigations revealing compressed-loop military AI targeting systems.',
    whyItMatters: 'Highlighted the urgent human cost when militaries deploy automated targeting tools in dense cities.',
    affectedGroups: ['Everyday Public', 'Defense & Armed Conflict']
  },
  '87': {
    plainEnglish: 'California enacted SB 53 requiring massive AI labs to publish safety plans, report dangerous incidents within 15 days, and protect whistleblowers who speak up.',
    whyItMatters: 'Gave insiders legal protection to warn the public if a frontier AI company cuts safety corners.',
    affectedGroups: ['AI Labs & Tech', 'Workers & Creators', 'Everyday Public']
  },
  '88': {
    plainEnglish: '164 nations backed a UN resolution seeking strict rules on autonomous weapons, while the US reversed past support and joined Russia and Israel in voting No.',
    whyItMatters: 'Exposed a major diplomatic rift where the vast majority of countries want killer-robot rules opposed by top military powers.',
    affectedGroups: ['Defense & Armed Conflict', 'Everyday Public']
  },
  '90': {
    plainEnglish: 'White House Executive Order 14365 created a Justice Department task force to sue states that pass their own AI safety and consumer laws—even though Congress still passed no federal replacement.',
    whyItMatters: 'Put existing state protections for families and workers at risk while leaving a national protection vacuum.',
    affectedGroups: ['Everyday Public', 'Workers & Creators', 'Judges & Lawmakers']
  },
  '93': {
    plainEnglish: 'A Paris court convicted industrial firm Lafarge and its former CEO (6 years prison) over Syria terror financing—a historic warning that corporations and tech suppliers face criminal liability in war zones.',
    whyItMatters: 'Establishes real corporate prison and financial accountability when vendors enable atrocities or sanctioned actors in conflict.',
    affectedGroups: ['Defense & Armed Conflict', 'Judges & Lawmakers', 'AI Labs & Tech']
  },
  '94': {
    plainEnglish: 'Under intense tech lobbying and federal-lawsuit pressure, Colorado repealed its landmark 2024 AI anti-discrimination law and delayed a narrower version until 2027.',
    whyItMatters: 'Demonstrated how vulnerable state-by-state US protections are compared to durable continental laws like the EU AI Act.',
    affectedGroups: ['Everyday Public', 'Workers & Creators', 'Judges & Lawmakers']
  },
  '96': {
    plainEnglish: 'On Oct 29, 2026, 163 countries voted at the UN to push for a legally binding treaty banning unregulable autonomous weapons—opposed by just 5 states including the US and Russia.',
    whyItMatters: 'Shows overwhelming global public consensus demanding international law before autonomous warfare escalates unchecked.',
    affectedGroups: ['Defense & Armed Conflict', 'Everyday Public']
  },
  '97': {
    plainEnglish: 'At the Nov 2026 UN CCW Review Conference, nations extended killer-robot talks into 2027–2028 but stopped short of promising a binding treaty—drawing criticism from the Red Cross and rights groups.',
    whyItMatters: 'Shows how consensus diplomacy lets a handful of holdouts slow-walk urgent humanitarian limits on autonomous weapons.',
    affectedGroups: ['Defense & Armed Conflict', 'Judges & Lawmakers']
  }
};

function inferAudienceGroups(ev) {
  const groups = new Set();
  const text = `${ev.title || ''} ${ev.description || ''} ${(ev.themes || []).join(' ')}`.toLowerCase();
  if (ev.bindingStatus === 'Military Policy & IHL' || text.includes('weapon') || text.includes('ihl') || text.includes('nuclear') || text.includes('military') || text.includes('ccw') || text.includes('reaim')) {
    groups.add('Defense & Armed Conflict');
  }
  if (text.includes('privacy') || text.includes('biometric') || text.includes('facial') || text.includes('human rights') || text.includes('discrimination') || text.includes('gdpr')) {
    groups.add('Privacy & Civil Rights');
  }
  if (text.includes('worker') || text.includes('employ') || text.includes('copyright') || text.includes('actor') || text.includes('writer') || text.includes('voice') || text.includes('creator')) {
    groups.add('Workers & Creators');
  }
  if (text.includes('gpai') || text.includes('frontier') || text.includes('standard') || text.includes('compute') || text.includes('model') || ev.bindingStatus === 'Binding Hard Law') {
    groups.add('AI Labs & Tech');
  }
  if (ev.bindingStatus === 'Binding Hard Law' || ev.category === 'Judicial Precedent' || ev.category === 'International Law') {
    groups.add('Judges & Lawmakers');
  }
  if (groups.size === 0 || text.includes('consumer') || text.includes('deepfake') || text.includes('transparency') || text.includes('public') || text.includes('citizen') || ev.bindingStatus === 'Binding Hard Law') {
    groups.add('Everyday Public');
  }
  return Array.from(groups).slice(0, 3);
}

function buildFallbackPlainEnglish(ev) {
  const cleanFirstSentence = String(ev.description || '')
    .split(/(?<=[.!?])\s+/)[0]
    .replace(/\((?:Regulation|Directive|A\/RES|CETS|Case|ECLI)[^)]*\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  const jur = ev.jurisdiction ? `${ev.jurisdiction}: ` : '';
  return `${jur}${cleanFirstSentence}`;
}

function buildFallbackWhyMatters(ev) {
  if (ev.bindingStatus === 'Binding Hard Law') {
    return 'Creates legally enforceable duties, rights, or penalties—not merely voluntary promises—within its jurisdiction.';
  }
  if (ev.bindingStatus === 'Military Policy & IHL') {
    return 'Directly addresses human responsibility, civilian protection, and escalation risks in military AI and autonomous weapons.';
  }
  if (ev.bindingStatus === 'Summit & Conference') {
    return 'Brought governments and experts together to align international AI safety norms and red lines across borders.';
  }
  if (ev.bindingStatus === 'National Strategy') {
    return 'Signals how a major government prioritizes national AI investment, sovereignty, and regulatory guardrails.';
  }
  if (ev.bindingStatus === 'Soft Law & Standards') {
    return 'Establishes shared technical or ethical benchmarks frequently adopted into later binding legislation and corporate audits.';
  }
  return 'Shaped how courts, engineers, and citizens understand the risks and accountability limits of automated systems.';
}

// Merge & enrich every milestone cleanly
const map = new Map(data.map(item => [String(item.id), item]));
for (const nm of NEW_MILESTONES) {
  map.set(String(nm.id), nm);
}

const enriched = Array.from(map.values())
  .map(ev => {
    const custom = CUSTOM_PUBLIC_SUMMARIES[String(ev.id)];
    const out = { ...ev };
    out.plainEnglish = ev.plainEnglish || custom?.plainEnglish || buildFallbackPlainEnglish(ev);
    out.whyItMatters = ev.whyItMatters || custom?.whyItMatters || buildFallbackWhyMatters(ev);
    out.affectedGroups = (ev.affectedGroups && ev.affectedGroups.length > 0)
      ? ev.affectedGroups
      : (custom?.affectedGroups || inferAudienceGroups(ev));
    return out;
  })
  .sort((a, b) => (a.sortYear || 0) - (b.sortYear || 0));

const jsonText = JSON.stringify(enriched, null, 2);
fs.writeFileSync(PUBLIC_JSON, jsonText);
fs.writeFileSync(WP_JSON, jsonText);

console.log(`Synced ${enriched.length} fully enriched milestones (plainEnglish + whyItMatters + affectedGroups) to:`);
console.log(' -', PUBLIC_JSON);
console.log(' -', WP_JSON);
