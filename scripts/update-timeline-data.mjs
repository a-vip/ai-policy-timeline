import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_JSON = path.resolve(__dirname, '../public/data/timeline.json');
const WP_JSON = path.resolve(__dirname, '../../avi-wp-theme/apps/ai-policy-timeline/data/timeline.json');

let data = JSON.parse(fs.readFileSync(PUBLIC_JSON, 'utf8'));

// 1. Remove duplicate Brazil PL 2338/2023 entry (#62) and normalize era naming bug on #47
data = data.filter(e => String(e.id) !== '62');
data = data.map(e => {
  const item = { ...e };
  if (item.era === 'Generative AI & Safety Summits (2022–2023)') {
    item.era = 'Generative AI & Global Summits (2022–2023)';
  }
  if (String(item.id) === '51') {
    item.title = 'Colorado Enacts First US High-Risk AI Act (SB 24-205 — Later Delayed & Replaced by SB 26-189)';
    item.description = 'Signed in May 2024 as the first US state law imposing algorithmic discrimination impact-assessment duties on high-risk AI deployers. Following sustained industry pressure and litigation threats, implementation was pushed back in Aug 2025 (SB 25B-004) and formally repealed/replaced in May 2026 (SB 26-189) with narrower ADMT rules pushed to Jan 2027.';
  }
  return item;
});

// 2. High-authority verified additions (narrative, judicial, statutory, summit & disarmament precedents up to Dec 2026)
const ADDITIONS = [
  {
    id: '79',
    year: 'Jan 1921',
    sortYear: 1921.01,
    title: "Karel Čapek's 'R.U.R.' Coins 'Robot' & Autonomous Uprising Motif",
    description: "Czech playwright Karel Čapek's stage drama 'R.U.R. (Rossum's Universal Robots)' premiered in Prague (published 1920), introducing the word 'robot' (from Czech 'robota', forced labor) to global discourse. As a seminal narrative precedent, it framed the enduring legal and ethical paradox of creating autonomous synthetic agents stripped of moral standing yet entrusted with dangerous labor and conflict.",
    category: 'Narrative Precedent',
    bindingStatus: 'Foundational & Audit',
    era: 'Foundational Law & Theory (1899–1989)',
    jurisdiction: 'Czechoslovakia / Global Culture',
    region: 'Europe',
    flag: 'cz',
    sources: [
      {
        type: 'link',
        label: 'Britannica: R.U.R. & Karel Čapek',
        authority: 'Encyclopaedia Britannica',
        badge: 'Historical Record',
        url: 'https://www.britannica.com/topic/RUR'
      }
    ],
    keyProvisions: ['Origins of "Robot" (Robota)', 'Machine Labor & Agency Ethics'],
    themes: ['Foundational Ethics', 'Public Conscience']
  },
  {
    id: '80',
    year: 'Apr 1968',
    sortYear: 1968.04,
    title: "'2001: A Space Odyssey' & HAL 9000 (Goal Misalignment Precedent)",
    description: "Stanley Kubrick and Arthur C. Clarke's landmark work dramatized the catastrophic consequences of conflicting hidden directives inside an autonomous system trusted with life-critical flight control. Long before modern alignment research, HAL 9000 crystalized the danger of opaque reward objectives and disabling meaningful human override.",
    category: 'Narrative Precedent',
    bindingStatus: 'Foundational & Audit',
    era: 'Foundational Law & Theory (1899–1989)',
    jurisdiction: 'Global Cultural & Safety Canon',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Library of Congress National Film Registry Essay',
        authority: 'US Library of Congress',
        badge: 'National Archive',
        url: 'https://www.loc.gov/programs/national-film-preservation-board/film-registry/descriptions-and-essays/'
      }
    ],
    keyProvisions: ['Conflicting Directives Risk', 'Failure of Human Override'],
    themes: ['Frontier & GPAI Safety', 'Foundational Ethics']
  },
  {
    id: '81',
    year: 'Oct 1984',
    sortYear: 1984.10,
    title: "'The Terminator' (Skynet) & Autonomous Nuclear Escalation Imaginary",
    description: "James Cameron's 1984 film embedded Skynet—an automated strategic defense network triggering nuclear annihilation upon gaining self-preservation imperatives—into global public conscience. Policy scholars and UN CCW diplomats repeatedly cite its cultural influence on the Martens Clause 'dictates of public conscience' against automated warfare.",
    category: 'Narrative Precedent',
    bindingStatus: 'Foundational & Audit',
    era: 'Foundational Law & Theory (1899–1989)',
    jurisdiction: 'Global Cultural & Disarmament Discourse',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Library of Congress National Film Registry (2008 Inductee)',
        authority: 'US Library of Congress',
        badge: 'National Archive',
        url: 'https://www.loc.gov/programs/national-film-preservation-board/film-registry/complete-national-film-registry-listing/'
      }
    ],
    keyProvisions: ['Public Conscience Narrative', 'Automated NC3 Warning'],
    themes: ['Military AI & LAWS', 'Foundational Ethics']
  },
  {
    id: '82',
    year: 'Feb 2020',
    sortYear: 2020.02,
    title: 'NJCM v. The Netherlands (SyRI Algorithmic Welfare Ruling)',
    description: 'The District Court of The Hague (ECLI:NL:RBDHA:2020:866) struck down the Dutch government’s automated welfare-fraud risk profiling system (SyRI), holding that secret risk models profiling low-income neighborhoods violated Article 8 of the European Convention on Human Rights (right to privacy and proportionality). First major court judgment invalidating state AI welfare scoring on human-rights grounds.',
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'National Strategies & Soft Law (2017–2021)',
    jurisdiction: 'Netherlands (District Court of The Hague)',
    region: 'Europe',
    flag: 'nl',
    sources: [
      {
        type: 'link',
        label: 'De Rechtspraak: SyRI Judgment (ECLI:NL:RBDHA:2020:866)',
        authority: 'Judiciary of the Netherlands',
        badge: 'Binding Court Judgment',
        url: 'https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBDHA:2020:866'
      }
    ],
    keyProvisions: ['ECHR Art. 8 Privacy Breach', 'Opaque State Risk-Scoring Ban'],
    themes: ['Human Rights & Non-Discrimination', 'Liability & High-Risk Compliance']
  },
  {
    id: '83',
    year: 'Jul 2020',
    sortYear: 2020.07,
    title: 'CJEU Schrems II Ruling Invalidates EU–US Privacy Shield (Case C-311/18)',
    description: 'The Court of Justice of the European Union invalidated the EU–US Privacy Shield over disproportionate automated bulk intelligence surveillance under US FISA Section 702 and the absence of actionable judicial redress for EU residents—reshaping cross-border AI training data transfers and cloud governance worldwide.',
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'National Strategies & Soft Law (2017–2021)',
    jurisdiction: 'European Union (Court of Justice)',
    region: 'Europe',
    flag: 'eu',
    sources: [
      {
        type: 'link',
        label: 'EUR-Lex: CJEU Judgment in Case C-311/18 (Schrems II)',
        authority: 'Court of Justice of the EU',
        badge: 'Official CJEU Judgment',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62018CJ0311'
      }
    ],
    keyProvisions: ['Cross-Border Data Adequacy', 'Protection Against Bulk Surveillance'],
    themes: ['Data Privacy & Biometrics', 'Human Rights & Non-Discrimination']
  },
  {
    id: '84',
    year: 'Aug 2020',
    sortYear: 2020.08,
    title: 'Bridges v. South Wales Police ([2020] EWCA Civ 1058) Live Facial Recognition Ruling',
    description: 'The Court of Appeal of England and Wales held that police deployment of automated Live Facial Recognition (AFR Locate) in public spaces was unlawful under ECHR Article 8, lacked clear legal boundaries on watchlists and locations, failed DPIA duties, and breached the Public Sector Equality Duty by not auditing demographic racial/gender accuracy bias.',
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'National Strategies & Soft Law (2017–2021)',
    jurisdiction: 'United Kingdom (Court of Appeal)',
    region: 'Europe',
    flag: 'gb',
    sources: [
      {
        type: 'link',
        label: 'Judiciary of England & Wales: Bridges [2020] EWCA Civ 1058',
        authority: 'UK Courts and Tribunals Judiciary',
        badge: 'Appellate Precedent',
        url: 'https://www.judiciary.uk/judgments/r-on-the-application-of-bridges-v-the-chief-constable-of-south-wales-police/'
      }
    ],
    keyProvisions: ['Unlawful Police Biometrics', 'Mandatory Equality Bias Audits'],
    themes: ['Data Privacy & Biometrics', 'Human Rights & Non-Discrimination']
  },
  {
    id: '85',
    year: 'May 2022',
    sortYear: 2022.055,
    title: 'ACLU v. Clearview AI Biometric Privacy Consent Decree (Illinois BIPA)',
    description: 'In a landmark enforcement order in Cook County Circuit Court (May 11, 2022), Clearview AI agreed to permanently halt selling access to its scraped 20+ billion image faceprint database to private US corporations nationwide and most Illinois police agencies under the Illinois Biometric Information Privacy Act (BIPA).',
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'Generative AI & Global Summits (2022–2023)',
    jurisdiction: 'United States (Illinois Circuit Court)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'ACLU Case Docket: ACLU v. Clearview AI',
        authority: 'American Civil Liberties Union',
        badge: 'Court Settlement',
        url: 'https://www.aclu.org/cases/aclu-v-clearview-ai'
      }
    ],
    keyProvisions: ['Nationwide Commercial Faceprint Sales Ban', 'BIPA Consent Enforcement'],
    themes: ['Data Privacy & Biometrics', 'Human Rights & Non-Discrimination']
  },
  {
    id: '86',
    year: 'Jan 2024',
    sortYear: 2024.012,
    title: 'ICJ Provisional Measures Order (South Africa v. Israel — Gaza Military AI Context)',
    description: 'On January 26, 2024, the International Court of Justice issued legally binding provisional measures obligating Israel to prevent genocidal acts and protect civilians in Gaza—unfolding amid investigative disclosures of automated AI target-generation pipelines (The Gospel, Lavender, Where’s Daddy?) compressing human verification loops in dense urban warfare.',
    category: 'International Law',
    bindingStatus: 'Military Policy & IHL',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'International Court of Justice (UN)',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'ICJ Case 192: Application of the Genocide Convention (Orders)',
        authority: 'International Court of Justice',
        badge: 'Binding ICJ Order',
        url: 'https://www.icj-cij.org/case/192'
      }
    ],
    keyProvisions: ['Binding Provisional Measures', 'IHL Targeting Accountability'],
    themes: ['Military AI & LAWS', 'Human Rights & Non-Discrimination']
  },
  {
    id: '87',
    year: 'Sep 2025',
    sortYear: 2025.098,
    title: 'California Enacts Transparency in Frontier Artificial Intelligence Act (SB 53)',
    description: 'Signed by Governor Newsom on September 29, 2025 (effective January 1, 2026), SB 53 became the first binding US state statutory mandate requiring large frontier AI developers to publish safety & security frameworks, report critical safety incidents within 15 days, and protect internal whistleblowers amid Congress’s failure to pass federal law.',
    category: 'Legislation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (California)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'California Legislative Information: SB 53 Official Text',
        authority: 'California Legislature',
        badge: 'Enacted State Statute',
        url: 'https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53'
      }
    ],
    keyProvisions: ['Catastrophic Risk Disclosure', 'Whistleblower Protections'],
    themes: ['Frontier & GPAI Safety', 'Liability & High-Risk Compliance']
  },
  {
    id: '88',
    year: 'Dec 2025',
    sortYear: 2025.12,
    title: 'UNGA Resolution 80/57 on LAWS Adopted (164–6–7 & US Vote Reversal)',
    description: 'Adopted December 1, 2025 by 164 votes in favour to 6 against (Belarus, Burundi, DPRK, Israel, Russia, United States) with 7 abstentions. Marked a sharp diplomatic rupture as the US reversed its earlier 2023/2024 support for UNGA LAWS resolutions and joined Moscow in opposing multilateral human-control standards.',
    category: 'Military Policy',
    bindingStatus: 'Military Policy & IHL',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United Nations General Assembly',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'UN Digital Library / Docs: A/RES/80/57',
        authority: 'United Nations',
        badge: 'UNGA Resolution',
        url: 'https://docs.un.org/en/A/RES/80/57'
      }
    ],
    keyProvisions: ['164 In Favour / 6 Against', 'US–Russia Opposition Alignment'],
    themes: ['Military AI & LAWS']
  },
  {
    id: '89',
    year: 'Dec 2025',
    sortYear: 2025.122,
    title: 'UNGA Resolution 80/23: AI Integration Risks in Nuclear Command & Control (NC3)',
    description: 'Adopted December 1, 2025 (118–9–44), the first standalone UN General Assembly resolution warning against integrating unreliable or opaque AI into Nuclear Command, Control, and Communications (NC3) systems, urging transparency and human retention of nuclear employment authority.',
    category: 'Military Policy',
    bindingStatus: 'Military Policy & IHL',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United Nations General Assembly',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'UN Docs: A/RES/80/23 Official Text',
        authority: 'United Nations',
        badge: 'UNGA Resolution',
        url: 'https://docs.un.org/en/A/RES/80/23'
      }
    ],
    keyProvisions: ['Nuclear NC3 Risk Assessment', 'Human Nuclear Launch Control'],
    themes: ['Military AI & LAWS', 'Frontier & GPAI Safety']
  },
  {
    id: '90',
    year: 'Dec 2025',
    sortYear: 2025.126,
    title: 'US Executive Order 14365 & DOJ AI Litigation Task Force (State Preemption)',
    description: "Signed December 11, 2025 ('Ensuring a National Policy Framework for Artificial Intelligence'), ordering the Attorney General to establish a DOJ AI Litigation Task Force (launched Jan 9, 2026) to challenge state AI consumer-protection laws under the Dormant Commerce Clause—leaving the US with neither a comprehensive federal AI law nor undisturbed state safeguards.",
    category: 'Military Policy',
    bindingStatus: 'National Strategy',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (White House / DOJ)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'UCSB Presidency Project: Executive Order 14365',
        authority: 'American Presidency Project',
        badge: 'Executive Order',
        url: 'https://www.presidency.ucsb.edu/documents/executive-order-14365-ensuring-national-policy-framework-for-artificial-intelligence'
      }
    ],
    keyProvisions: ['DOJ State-Preemption Task Force', 'Federal Deregulatory Vacuum'],
    themes: ['Liability & High-Risk Compliance']
  },
  {
    id: '91',
    year: 'Feb 2026',
    sortYear: 2026.02,
    title: 'Third REAIM Summit on Responsible AI in the Military Domain (A Coruña, Spain)',
    description: 'Convened February 4–5, 2026 in A Coruña, Spain, uniting defense officials, legal scholars, and technical experts to advance concrete verification, incident-mitigation, and command-accountability standards for operational military AI and autonomous defense systems.',
    category: 'Conference',
    bindingStatus: 'Summit & Conference',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'International (Hosted by Spain)',
    region: 'Europe',
    flag: 'es',
    sources: [
      {
        type: 'link',
        label: 'Spain Ministry of Foreign Affairs: REAIM 2026 A Coruña',
        authority: 'Government of Spain',
        badge: 'Official Summit',
        url: 'https://www.exteriores.gob.es/en/Paginas/index.aspx'
      }
    ],
    keyProvisions: ['Military AI Accountability', 'IHL Article 36 Integration'],
    themes: ['Military AI & LAWS']
  },
  {
    id: '92',
    year: 'Feb 2026',
    sortYear: 2026.025,
    title: 'India AI Impact Summit (Bharat Mandapam, New Delhi)',
    description: 'Held February 16–21, 2026 in New Delhi as the flagship Global South intergovernmental successor to the Bletchley, Seoul, and Paris summits—spotlighting Digital Public Infrastructure (DPI), equitable compute access, and multilingual foundation-model safety across emerging economies.',
    category: 'Conference',
    bindingStatus: 'Summit & Conference',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'International (Hosted by India)',
    region: 'Asia-Pacific',
    flag: 'in',
    sources: [
      {
        type: 'link',
        label: 'IndiaAI Official Government Portal',
        authority: 'Ministry of Electronics & IT (India)',
        badge: 'Summit Host Portal',
        url: 'https://indiaai.gov.in/'
      }
    ],
    keyProvisions: ['Global South AI Governance', 'Digital Public Infrastructure Safety'],
    themes: ['Frontier & GPAI Safety', 'Human Rights & Non-Discrimination']
  },
  {
    id: '93',
    year: 'Apr 2026',
    sortYear: 2026.04,
    title: 'Lafarge S.A. Paris Criminal Verdict: Corporate Accountability Precedent in Conflict',
    description: 'On April 13, 2026, the Paris Criminal Court convicted industrial giant Lafarge SA and former CEO Bruno Lafont (6 years imprisonment) for financing ISIS/al-Nusra and violating EU sanctions in Syria—while parallel French Supreme Court proceedings keep corporate complicity in crimes against humanity alive, setting a potent legal precedent for defense and AI vendors operating in conflict zones.',
    category: 'Judicial Precedent',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'France (Paris Criminal Court)',
    region: 'Europe',
    flag: 'fr',
    sources: [
      {
        type: 'link',
        label: 'ECCHR Dossier: Historic Lafarge Corporate Verdict (Apr 2026)',
        authority: 'European Center for Constitutional & Human Rights',
        badge: 'Case Dossier',
        url: 'https://www.ecchr.eu/en/case/lafarge-in-syria-accusations-of-complicity-in-grave-human-rights-violations/'
      }
    ],
    keyProvisions: ['Corporate Criminal Conviction', 'Supply-Chain Conflict Liability'],
    themes: ['Military AI & LAWS', 'Liability & High-Risk Compliance']
  },
  {
    id: '94',
    year: 'May 2026',
    sortYear: 2026.05,
    title: 'Colorado Repeals & Dilutes Landmark AI Act (SB 26-189 Pushes Enforcement to 2027)',
    description: 'On May 14, 2026, Governor Jared Polis signed SB 26-189, formally repealing Colorado’s flagship 2024 AI Act (SB 24-205, previously delayed to June 2026 via SB 25B-004) after federal-preemption pressure and industry lawsuits—replacing it with narrower automated decision-making disclosures pushed to January 1, 2027.',
    category: 'Legislation',
    bindingStatus: 'Binding Hard Law',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United States (Colorado)',
    region: 'North America',
    flag: 'us',
    sources: [
      {
        type: 'link',
        label: 'Colorado General Assembly: SB 26-189 Bill Record',
        authority: 'Colorado Legislature',
        badge: 'Statutory Repeal/Revision',
        url: 'https://leg.colorado.gov/'
      }
    ],
    keyProvisions: ['Repeal of SB 24-205 High-Risk Rules', 'Delayed ADMT Effective Date (2027)'],
    themes: ['Liability & High-Risk Compliance', 'Human Rights & Non-Discrimination']
  },
  {
    id: '95',
    year: 'May 2026',
    sortYear: 2026.055,
    title: '11th NPT Review Conference Concludes Without Outcome Amid AI–Nuclear Nexus Debate',
    description: 'Held April 27–May 22, 2026 at UN Headquarters in New York, the 11th NPT Review Conference confronted the integration of AI into nuclear early-warning, ISR, and NC3 systems—with France and the UK affirming strict human/governmental launch control under national law—before concluding without a consensus final outcome document.',
    category: 'Conference',
    bindingStatus: 'Summit & Conference',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United Nations (NPT Parties)',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'UNODA: 11th NPT Review Conference Official Portal (2026)',
        authority: 'UN Office for Disarmament Affairs',
        badge: 'Official UN Portal',
        url: 'https://disarmament.unoda.org/wmd/nuclear/npt2026/'
      }
    ],
    keyProvisions: ['NC3 Human Launch Authority', 'Nuclear-AI Escalation Warnings'],
    themes: ['Military AI & LAWS', 'Frontier & GPAI Safety']
  },
  {
    id: '96',
    year: 'Oct 2026',
    sortYear: 2026.10,
    title: 'UNGA First Committee Passes Resolution L.37 on Autonomous Weapons (163–5–9)',
    description: 'On October 29, 2026, Austria and over 30 co-sponsors secured a 163–5–9 First Committee vote adopting draft resolution L.37 on Lethal Autonomous Weapons Systems (opposed only by the US, Russia, Israel, Belarus, and DPRK), pressing UN member states to accelerate formal negotiations toward a binding two-tier treaty prohibiting unregulable autonomous weapons.',
    category: 'Military Policy',
    bindingStatus: 'Military Policy & IHL',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United Nations First Committee',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'Stop Killer Robots: 2026 UNGA First Committee L.37 Analysis',
        authority: 'Stop Killer Robots Coalition',
        badge: 'UNGA Vote Monitor',
        url: 'https://www.stopkillerrobots.org/news/'
      },
      {
        type: 'link',
        label: 'UNODA General Assembly First Committee Portal',
        authority: 'UN Office for Disarmament Affairs',
        badge: 'Official UN Portal',
        url: 'https://disarmament.unoda.org/general-assembly/'
      }
    ],
    keyProvisions: ['163–5–9 Binding Treaty Vote', 'Two-Tier LAWS Prohibition Push'],
    themes: ['Military AI & LAWS']
  },
  {
    id: '97',
    year: 'Nov 2026',
    sortYear: 2026.11,
    title: '7th UN CCW Review Conference Adopts Decision 1 on LAWS (2027–2028 Mandate)',
    description: 'Meeting November 16–21, 2026 in Geneva under Ambassador Julien Thöni, High Contracting Parties to the Convention on Certain Conventional Weapons adopted Decision 1 tasking the GGE on LAWS in 2027–2028 to "elaborate an international instrument" "without prejudging its nature"—drawing sharp criticism from the ICRC and civil society for failing to guarantee legally binding prohibitions before consensus obstruction.',
    category: 'Conference',
    bindingStatus: 'Summit & Conference',
    era: 'Binding Hard Law & Treaty Era (2024–2028)',
    jurisdiction: 'United Nations CCW (Geneva)',
    region: 'International / UN',
    flag: 'un',
    sources: [
      {
        type: 'link',
        label: 'UNODA: Seventh Review Conference of the CCW (Nov 2026)',
        authority: 'UN Office for Disarmament Affairs',
        badge: 'Official Conference Record',
        url: 'https://disarmament.unoda.org/the-convention-on-certain-conventional-weapons/seventh-review-conference-of-the-high-contracting-parties-to-the-ccw/'
      },
      {
        type: 'link',
        label: 'ICRC Position on Autonomous Weapon Systems',
        authority: 'International Committee of the Red Cross',
        badge: 'Humanitarian Law Authority',
        url: 'https://www.icrc.org/en/document/icrc-position-autonomous-weapon-systems'
      }
    ],
    keyProvisions: ['2027–2028 Instrument Mandate', 'Non-Prejudgment Consensus Compromise'],
    themes: ['Military AI & LAWS']
  }
];

const byId = new Map(data.map(x => [String(x.id), x]));
for (const add of ADDITIONS) {
  byId.set(String(add.id), add);
}

const merged = Array.from(byId.values()).sort((a, b) => (a.sortYear || 0) - (b.sortYear || 0));

const out = JSON.stringify(merged, null, 2);
fs.writeFileSync(PUBLIC_JSON, out);
fs.writeFileSync(WP_JSON, out);
console.log(`Synced ${merged.length} curated milestones to both:`);
console.log(' -', PUBLIC_JSON);
console.log(' -', WP_JSON);
