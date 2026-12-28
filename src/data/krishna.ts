export interface CaseStudy {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  category:
    | 'Enterprise Analytics'
    | 'Data & Governance'
    | 'Agile & UAT'
    | 'UI/UX & MarTech'
    | 'Campaign & Growth';
  tags: string[];
  client: string;
  role: string;
  timeframe: string;
  impactHeadline: string;
  metrics: { label: string; value: string }[];
  folderColor: string;
  folderAccent: string;
  summary: string;
  overview: string;
  problem: string;
  approach: string[];
  architectureOrFlow: string[];
  outcomes: string[];
  tools: string[];
}

export interface PracticeTab {
  id: string;
  label: string;
  kicker: string;
  summary: string;
  statText: string;
  groups: {
    title: string;
    items: string[];
  }[];
  tools?: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  client?: string;
  period: string;
  location: string;
  type: 'primary' | 'internship' | 'early';
  highlights: string[];
  tags: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: 'Data & AI' | 'Agile & Delivery' | 'Marketing & Product';
}

export const PROFILE = {
  name: 'Krishna Telang',
  shortName: 'Krishna',
  initials: 'KT',
  title: 'Business Analyst & Agile Project Coordinator',
  headlineRole: 'Techno-Functional Business Analyst · Agile Delivery',
  location: 'Mumbai, India',
  region: 'Mumbai Metropolitan Region',
  email: 'k.telang2001@gmail.com',
  phone: '+91 8130276350',
  linkedin: 'https://www.linkedin.com/in/krishnatelang',
  resumeUrl: './Krishna_Telang_Resume.pdf',
  avatarUrl: './krishna-portrait.webp',
  statusText: 'Delivering enterprise analytics for Tata Motors',
  paperStatusText: 'Analytics, Governance & Agile Delivery @ Tata Technologies',
  personality: 'ENFJ-A',
  summary:
    'Techno-Functional Business Analyst and Agile Project Coordinator experienced in delivering enterprise analytics solutions for Tata Motors. Skilled in requirements engineering, BRD/FRD documentation, stakeholder management, KPI frameworks, Agile delivery, and UAT — bridging business strategy, data engineering, and UI/UX.',
  paperStickyNote: [
    "hi, I'm Krishna!",
    'I turn complex enterprise data into clear KPIs, clean Medallion pipelines & zero-escalation sprints.',
    'Always curious. Poke around ↓',
  ],
};

export const HERO_PULSE_CARDS = [
  {
    id: 'impact',
    kicker: 'Delivery Pulse · Tata Motors',
    title: '10+ Enterprise Analytics Apps',
    subtitle: '85% analysis effort reduced · +19% data quality · +11% CSAT',
    badge: '100% On-Time Sprints',
    accent: '#2f6bff',
  },
  {
    id: 'recognition',
    kicker: 'Recent Recognition · FY 25–26',
    title: 'Champion of the Quarter & Top Performer',
    subtitle: 'Q3 & Q4 FY 2025–26 · 5 concurrent 15-day Agile modules, 0 escalations',
    badge: 'TBEM Governance Lead',
    accent: '#e4664a',
  },
];

export interface SpotifyTrack {
  id: string;
  uri: string;
  url: string;
  embedUrl: string;
  title: string;
  artist: string;
  subtitle: string;
  accent: string;
  fallbackCover: string;
}

export const SPOTIFY_TRACKS: SpotifyTrack[] = [
  {
    id: '08mG3Y1vljYA6bvDt4Wqkj',
    uri: 'spotify:track:08mG3Y1vljYA6bvDt4Wqkj',
    url: 'https://open.spotify.com/track/08mG3Y1vljYA6bvDt4Wqkj',
    embedUrl: 'https://open.spotify.com/embed/track/08mG3Y1vljYA6bvDt4Wqkj?utm_source=generator&theme=0',
    title: 'Back In Black',
    artist: 'AC/DC',
    subtitle: 'Back In Black (1980)',
    accent: '#e4664a',
    fallbackCover:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#0c0c0e"/><rect x="10" y="10" width="100" height="100" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2"/><text x="60" y="54" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="900" font-size="22">AC/DC</text><text x="60" y="76" text-anchor="middle" fill="#a1a1aa" font-family="monospace" font-size="10">BACK IN BLACK</text></svg>`
      ),
  },
  {
    id: '6pWgRkpqVfxnj3WuIcJ7WP',
    uri: 'spotify:track:6pWgRkpqVfxnj3WuIcJ7WP',
    url: 'https://open.spotify.com/track/6pWgRkpqVfxnj3WuIcJ7WP',
    embedUrl: 'https://open.spotify.com/embed/track/6pWgRkpqVfxnj3WuIcJ7WP?utm_source=generator&theme=0',
    title: 'Cornfield Chase',
    artist: 'Hans Zimmer',
    subtitle: 'Interstellar (Original Motion Picture Soundtrack)',
    accent: '#2f6bff',
    fallbackCover:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><circle cx="60" cy="60" r="38" fill="none" stroke="#60a5fa" stroke-width="2"/><text x="60" y="56" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-weight="700" font-size="14">INTERSTELLAR</text><text x="60" y="74" text-anchor="middle" fill="#60a5fa" font-family="monospace" font-size="9">CORNFIELD CHASE</text></svg>`
      ),
  },
];

export const ORGANIZATIONS = [
  { name: 'Tata Motors', role: 'Enterprise Client' },
  { name: 'Tata Technologies', role: 'Business Analyst' },
  { name: 'Adfluence Hub', role: 'Project Execution' },
  { name: 'Amity University', role: 'MBA · 8.79 CGPA' },
  { name: 'Delhi University', role: 'BA · History & Pol. Sci.' },
  { name: 'TecTree', role: 'Business Dev' },
  { name: 'GrowPartner', role: 'Affiliate Marketing' },
  { name: 'Swell', role: 'Podcaster' },
];

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle?: string;
  body?: string;
  bullets?: string[];
  c1: string;
  c2: string;
}

export const ROTATING_ROLES = [
  'Techno-Functional Business Analyst',
  'Agile Project Coordinator',
  'Databricks & BI Specialist',
  'MarTech & UX Strategist',
];

export const DONALKY_SLIDES: HeroSlide[] = [
  {
    id: 'profile',
    kicker: 'PROFILE',
    title: 'Krishna Telang',
    body: 'Techno-Functional Business Analyst & Agile Project Coordinator delivering enterprise analytics for Tata Motors via Tata Technologies. Bridging BRD/FRD clarity, Databricks Medallion pipelines, Power BI KPIs, and 15-day sprints.',
    c1: '#ffffff',
    c2: '#ffffff',
  },
  {
    id: 'exp1',
    kicker: 'EXPERIENCE I · TATA TECHNOLOGIES',
    title: 'Tata Motors Analytics',
    subtitle: 'Business Analyst · Jan 2025 – Present · Mumbai',
    bullets: [
      'Led end-to-end delivery of 10+ enterprise analytics apps across ICE/EV service, vehicle tracking, warranty & customer intelligence.',
      'Led TBEM governance reviews delivering +19% data quality and 4 hours collective processing time saved.',
      'Automated reporting (~85% effort reduced), drove +11% CSAT, and supported MarTech for 3,000+ Sierra sales.',
    ],
    c1: '#4a90e2',
    c2: '#f0af2c',
  },
  {
    id: 'exp2',
    kicker: 'EXPERIENCE II · AGILE & GROWTH',
    title: 'Sprints & Execution',
    subtitle: '5 Concurrent Modules · Adfluence Hub · Early Ventures',
    bullets: [
      'Managed up to 5 concurrent Agile modules in 15-day sprints with 100% on-time deployments and zero escalations.',
      'Led Figma UI/UX redesigns, API & integration testing, and functional UAT stakeholder sign-offs.',
      'At Adfluence Hub (2024), streamlined SMM & influencer workflows, cutting campaign delivery time by 24%.',
    ],
    c1: '#50e3c2',
    c2: '#cd29fa',
  },
  {
    id: 'stack',
    kicker: 'CORE STACK & PLATFORMS',
    title: 'Databricks, SQL & BI',
    subtitle: 'Medallion Lakehouse & Multi-Source Validation',
    bullets: [
      'Databricks (Primary): Enterprise dataset onboarding via Bronze, Silver & Gold Medallion Architecture.',
      'SQL & Elasticsearch / Kibana: Multi-source querying, source-to-target mapping & ETL reconciliation.',
      'Power BI & Tableau: Defined 8–10 executive KPIs per dashboard with automated reporting pipelines.',
    ],
    c1: '#00c3ff',
    c2: '#003df2',
  },
  {
    id: 'ai',
    kicker: 'AI & EMERGING TECH',
    title: 'GenAI & Agents',
    subtitle: 'Databricks Accreditations & AI-Assisted Workflows',
    bullets: [
      'Databricks Academy Accreditations in Generative AI, Prompt Engineering & AI Agent Fundamentals.',
      'Applied Claude & Be10X AI workflows for rapid UI/UX wireframing, BRD structuring & spec acceleration.',
      'Combined human-centered ENFJ-A stakeholder leadership with AI-assisted reporting automation.',
    ],
    c1: '#19fa15',
    c2: '#6f42c1',
  },
  {
    id: 'credentials',
    kicker: 'EDUCATION & RECOGNITION',
    title: 'MBA & Awards',
    subtitle: 'Back-to-Back Quarterly Excellence · FY 2025–26',
    bullets: [
      'Champion of the Quarter (Q3 FY 2025–26) & Top Performer (Q4 FY 2025–26) at Tata Technologies.',
      'MBA in Marketing & International Business — Amity University, Noida (8.79 CGPA) · Best in Corporate Relations.',
      'BA in History & Political Science — University of Delhi (7.0 CGPA) · 11 Industry Certifications.',
    ],
    c1: '#ffc107',
    c2: '#fd7e14',
  },
];

export const CORE_STACK = [
  { name: 'Databricks', role: 'Prominent Platform · Medallion & GenAI', primary: true },
  { name: 'SQL', role: 'Querying & Validation', primary: true },
  { name: 'Power BI', role: 'Enterprise BI & KPIs', primary: true },
  { name: 'Elasticsearch / Kibana', role: 'Multi-Source Search & Logs', primary: false },
  { name: 'Jira & Agile', role: '15-Day Sprints & UAT', primary: false },
  { name: 'Figma', role: 'UI/UX Transformation', primary: false },
];

export const PRACTICE_TABS: PracticeTab[] = [
  {
    id: 'ba',
    label: 'Business Analysis',
    kicker: '01 / Requirements & Governance',
    summary:
      'Translating ambiguous business goals into unambiguous BRDs/FRDs, traceable user stories, and executive KPI frameworks across automotive domains.',
    statText: '10+ enterprise apps · 8–10 KPIs/dashboard · 0 escalations',
    groups: [
      {
        title: 'Requirements & Documentation',
        items: [
          'Requirements Gathering',
          'BRD / FRD Authoring',
          'User Stories',
          'Acceptance Criteria',
          'Requirements Traceability',
          'Gap Analysis',
          'Process Mapping',
        ],
      },
      {
        title: 'Stakeholder & Governance',
        items: [
          'Stakeholder Workshops',
          'Client Management',
          'TBEM Governance Reviews',
          'KPI Definition Frameworks',
          'Executive Reporting',
          'Cross-Functional Alignment',
        ],
      },
      {
        title: 'Domain Coverage (Tata Motors)',
        items: [
          'ICE & EV Service Analytics',
          'Vehicle Tracking',
          'Customer Intelligence',
          'Warranty Operations',
          'Sierra MarTech Support',
        ],
      },
    ],
    tools: ['Databricks', 'SQL', 'Power BI', 'Jira', 'Confluence / BRD Templates', 'Figma', 'Advanced Excel'],
  },
  {
    id: 'data',
    label: 'Data & Analytics',
    kicker: '02 / Platforms, Pipelines & BI',
    summary:
      'Hands-on across SQL, Databricks Medallion Architecture, Elasticsearch/Kibana, and Power BI to validate pipelines, reconcile datasets, and automate reporting.',
    statText: '+19% data quality · 4 hrs saved · ~85% effort reduced',
    groups: [
      {
        title: 'Platforms & Querying',
        items: [
          'SQL Querying & Validation',
          'Databricks',
          'Medallion Architecture (Bronze / Silver / Gold)',
          'Elasticsearch',
          'Kibana',
        ],
      },
      {
        title: 'Data Engineering & QA',
        items: [
          'Enterprise Data Migration',
          'Dataset Onboarding',
          'ETL Workflow Validation',
          'Source-to-Target Mapping',
          'Data Reconciliation',
          'Data Quality Checks',
        ],
      },
      {
        title: 'BI & Decision Intelligence',
        items: [
          'Power BI Dashboards',
          'Tableau Exposure',
          'Multi-Source Analysis',
          'Automated Reporting Workflows',
          'KPI Performance Tracking',
        ],
      },
    ],
    tools: ['Databricks', 'SQL', 'Power BI', 'Elasticsearch / Kibana', 'Tableau', 'Advanced Excel'],
  },
  {
    id: 'agile',
    label: 'Agile & UAT',
    kicker: '03 / Sprint Execution & Validation',
    summary:
      'Coordinating up to 5 concurrent Agile modules across tight 15-day sprint cadences with structured API validation, UAT orchestration, and stakeholder sign-offs.',
    statText: '5 concurrent modules · 15-day sprints · 100% on-time',
    groups: [
      {
        title: 'Agile Project Coordination',
        items: [
          'Agile & Scrum Delivery',
          '15-Day Sprint Planning',
          '5 Concurrent Modules',
          'SDLC Execution',
          'Release Coordination',
          'Risk & Escalation Prevention',
        ],
      },
      {
        title: 'Validation & Testing',
        items: [
          'UAT Leadership',
          'Functional Validation',
          'API & Integration Testing',
          'Defect Triage & Resolution',
          'Stakeholder Sign-Offs',
          'Post-Release Verification',
        ],
      },
    ],
    tools: ['Databricks', 'SQL', 'Power BI', 'Jira', 'Agile / Scrum', 'API Testing Tools'],
  },
  {
    id: 'ux',
    label: 'UI/UX & MarTech',
    kicker: '04 / Experience Design & Growth',
    summary:
      'Blending an MBA in Marketing & International Business with Figma redesigns and MarTech execution — driving measurable CSAT and vehicle sales impact.',
    statText: '+11% CSAT · 3,000+ Sierra sales · -24% campaign time',
    groups: [
      {
        title: 'UI/UX & Visual Craft',
        items: [
          'UI/UX Transformation',
          'Application Redesign',
          'Dashboard Wireframing',
          'Figma Prototyping',
          'Canva Visual Systems',
        ],
      },
      {
        title: 'Marketing & Growth Execution',
        items: [
          'MarTech Initiatives',
          'SMM Strategy Design',
          'Campaign Execution',
          'Influencer Coordination',
          'Affiliate Marketing',
          'Content & Podcasting',
        ],
      },
    ],
    tools: ['Figma', 'Canva', 'Google Digital Marketing', 'AI-Assisted Design'],
  },
  {
    id: 'ai',
    label: 'AI & Emerging Tech',
    kicker: '05 / GenAI, Agents & Automation',
    summary:
      'Trained across Databricks GenAI & AI Agent accreditations and Claude workflows — applying prompt engineering and AI-assisted design to speed up BA and UI lifecycles.',
    statText: '5 AI Certifications · Automated reporting & AI design',
    groups: [
      {
        title: 'AI Foundations & Accreditations',
        items: [
          'Generative AI Fundamentals',
          'Prompt Engineering Fundamentals',
          'AI Agent Fundamentals',
          'Claude & AI Productivity Tools',
        ],
      },
      {
        title: 'Applied AI in BA Workflows',
        items: [
          'AI-Assisted UI/UX Redesign',
          'Automated Reporting Pipelines',
          'Rapid Prototyping & Spec Drafting',
          'Insight Summarization',
        ],
      },
    ],
    tools: ['Databricks', 'SQL', 'Power BI', 'Claude', 'Prompt Engineering', 'Generative AI Tools'],
  },
  {
    id: 'credentials',
    label: 'Credentials',
    kicker: '06 / Education, Awards & Certifications',
    summary:
      'Academic grounding in Marketing, International Business, History & Political Science paired with 11 industry certifications and back-to-back quarterly performance awards.',
    statText: 'MBA 8.79 CGPA · 3 Awards · 11 Certifications',
    groups: [
      {
        title: 'Awards & Recognition',
        items: [
          'Champion of the Quarter (Q3 FY 2025–26)',
          'Top Performer (Q4 FY 2025–26)',
          'Best in Corporate Relations Award',
        ],
      },
      {
        title: 'Education',
        items: [
          'MBA – Marketing & International Business (Amity University, 8.79 CGPA)',
          'BA – History & Political Science (University of Delhi, 7.0 CGPA)',
        ],
      },
      {
        title: 'Selected Certifications',
        items: [
          'Data Analytics Fundamentals – Databricks',
          'Generative AI & AI Agent Fundamentals – Databricks',
          'Prompt Engineering Fundamentals – Databricks',
          'Fundamentals of Agile & PLM – TTL',
          'Introduction to SQL & NPD Project Mgmt – TTL',
          'AI Tools & Claude Workshop – Be10X',
          'Digital Marketing – Google',
        ],
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'enterprise-analytics-suite-tata-motors',
    id: '01',
    title: 'Enterprise Analytics Suite for Tata Motors',
    subtitle: 'ICE/EV Service, Vehicle Tracking, Customer Intelligence & Warranty',
    category: 'Enterprise Analytics',
    tags: ['Power BI', 'SQL', 'Elasticsearch/Kibana', 'KPI Frameworks', 'MarTech'],
    client: 'Tata Motors Passenger Vehicles (via Tata Technologies)',
    role: 'Techno-Functional Business Analyst',
    timeframe: 'Jan 2025 – Present',
    impactHeadline: '~85% reduction in reporting analysis effort · +11% CSAT',
    metrics: [
      { label: 'Enterprise Apps Delivered', value: '10+' },
      { label: 'KPIs per Dashboard', value: '8–10' },
      { label: 'Reporting Effort Reduced', value: '~85%' },
      { label: 'Customer Satisfaction Lift', value: '+11%' },
    ],
    folderColor: '#e8efff',
    folderAccent: '#2f6bff',
    summary:
      'Led end-to-end BA delivery across 10+ enterprise analytics applications spanning ICE/EV service, connected vehicle tracking, warranty operations, and customer intelligence.',
    overview:
      'Tata Motors passenger vehicle teams needed unified visibility across ICE and EV service operations, connected vehicle telemetry, customer intelligence, warranty claims, and MarTech launches. Manual reporting across disparate data sources slowed operational decisions.',
    problem:
      'Business stakeholders worked with fragmented spreadsheets and inconsistent KPI definitions across service, warranty, and customer intelligence functions, leading to high manual analysis overhead and delayed actionability.',
    approach: [
      'Facilitated structured stakeholder workshops to capture requirements into crisp BRDs, FRDs, process maps, and full requirements traceability matrices.',
      'Standardized 8–10 actionable KPIs per dashboard with clear calculation logic, drill-down paths, and executive reporting views.',
      'Executed multi-source validation across SQL, Databricks, Elasticsearch/Kibana, and Power BI before UAT sign-off.',
      'Supported UI/UX transformation using Figma and AI-assisted design tools, alongside MarTech initiatives supporting 3,000+ Tata Sierra vehicle sales.',
    ],
    architectureOrFlow: [
      'Stakeholder Workshops & Gap Analysis',
      'BRD / FRD & 8–10 KPI Specification',
      'SQL & Elasticsearch Multi-Source Validation',
      'Figma UI/UX Redesign & Power BI Delivery',
      'Automated Reporting & Executive Rollout',
    ],
    outcomes: [
      'Delivered 10+ enterprise analytics applications end-to-end across ICE/EV service, vehicle tracking, warranty, and customer intelligence.',
      'Automated reporting workflows, cutting manual analysis effort by approximately 85%.',
      'Contributed to an 11% improvement in customer satisfaction scores.',
      'Supported MarTech analytics & campaign initiatives contributing to 3,000+ Sierra vehicle sales.',
    ],
    tools: ['SQL', 'Databricks', 'Elasticsearch', 'Kibana', 'Power BI', 'Figma', 'Jira'],
  },
  {
    slug: 'databricks-medallion-migration-tbem',
    id: '02',
    title: 'Databricks Medallion Onboarding & TBEM Governance',
    subtitle: 'Bronze, Silver & Gold Data Mapping, ETL Reconciliation & Quality Audits',
    category: 'Data & Governance',
    tags: ['Databricks', 'Medallion Architecture', 'ETL', 'SQL', 'TBEM Governance'],
    client: 'Tata Motors (via Tata Technologies)',
    role: 'Business Analyst — Data & Governance Lead',
    timeframe: '2025 – 2026',
    impactHeadline: '+19% improvement in data quality · 4 hours collective processing saved',
    metrics: [
      { label: 'Data Quality Gain', value: '+19%' },
      { label: 'Processing Time Saved', value: '4 hrs' },
      { label: 'Architecture Layers', value: 'Bronze · Silver · Gold' },
      { label: 'Validation Scope', value: 'Source-to-Target' },
    ],
    folderColor: '#dff3ee',
    folderAccent: '#0f5257',
    summary:
      'Supported enterprise dataset onboarding onto Databricks Medallion Architecture and led TBEM governance reviews to elevate data accuracy and cut processing bottlenecks.',
    overview:
      'Transitioning legacy automotive datasets onto a governed Databricks lakehouse required strict source-to-target mapping, reconciliation rules, and executive governance under Tata Business Excellence Model (TBEM) standards.',
    problem:
      'Inconsistent schema mappings and unstandardized ETL checks across legacy feeds introduced reconciliation discrepancies and elongated batch processing windows.',
    approach: [
      'Authored detailed source-to-target data mapping specifications across Bronze (raw), Silver (cleansed/conformed), and Gold (consumption-ready) layers.',
      'Partnered with data engineering teams on ETL workflow logic, anomaly detection, and row/aggregate reconciliation.',
      'Led TBEM governance reviews, establishing repeatable data quality scorecards and audit trails.',
    ],
    architectureOrFlow: [
      'Source System Profiling & Lineage Mapping',
      'Bronze Layer Raw Ingestion Validation',
      'Silver Layer Cleansing & Business Rules',
      'Gold Layer KPI Aggregation & Reconciliation',
      'TBEM Governance Review & Sign-Off',
    ],
    outcomes: [
      'Improved enterprise data quality by 19% through structured reconciliation and TBEM governance reviews.',
      'Reduced collective data-processing time by 4 hours across reporting pipelines.',
      'Established reusable source-to-target validation templates for subsequent dataset onboardings.',
    ],
    tools: ['Databricks', 'SQL', 'ETL Workflows', 'Data Mapping', 'TBEM Frameworks'],
  },
  {
    slug: 'multi-module-agile-delivery-uat',
    id: '03',
    title: '5-Module Concurrent Agile Delivery & UAT',
    subtitle: '15-Day Sprint Cadence, API/Integration Testing & Zero-Escalation Releases',
    category: 'Agile & UAT',
    tags: ['Agile', 'Scrum', '15-Day Sprints', 'UAT', 'API Testing'],
    client: 'Tata Motors (via Tata Technologies)',
    role: 'Business Analyst & Agile Project Coordinator',
    timeframe: 'Jan 2025 – Present',
    impactHeadline: '100% on-time deployments · 0 escalations across 5 concurrent modules',
    metrics: [
      { label: 'Concurrent Modules', value: '5' },
      { label: 'Sprint Cadence', value: '15 Days' },
      { label: 'On-Time Deployment', value: '100%' },
      { label: 'Client Escalations', value: '0' },
    ],
    folderColor: '#fde8e2',
    folderAccent: '#e4664a',
    summary:
      'Managed up to 5 concurrent Agile modules through disciplined 15-day sprints, leading API validation, functional UAT, defect closure, and stakeholder sign-offs.',
    overview:
      'Delivering multiple interdependent analytics modules simultaneously for a major automotive OEM required tight sprint predictability, early defect discovery, and clear communication between product owners, engineers, and QA.',
    problem:
      'Parallel module tracks create dependency collisions, scope creep, and late-stage UAT bottlenecks if user stories and API contracts are not rigorously verified upfront.',
    approach: [
      'Broke down complex epics into sprint-ready user stories with explicit acceptance criteria and dependency flags in Jira.',
      'Ran structured 15-day sprint ceremonies across up to 5 concurrent tracks, resolving blockers proactively.',
      'Executed hands-on API & integration testing alongside functional UAT, managing defect triage to rapid closure before stakeholder sign-off.',
    ],
    architectureOrFlow: [
      'Backlog Grooming & Acceptance Criteria',
      '15-Day Sprint Execution (5 Parallel Tracks)',
      'API & Source-to-Target Integration QA',
      'Guided Stakeholder UAT & Defect Triage',
      'Production Sign-Off & Hypercare',
    ],
    outcomes: [
      'Achieved 100% on-time production deployments with zero client escalations.',
      'Recognized as Champion of the Quarter (Q3 FY 2025–26) and Top Performer (Q4 FY 2025–26).',
    ],
    tools: ['Jira', 'Agile / Scrum', 'API Testing', 'UAT Scripts', 'Traceability Matrix'],
  },
  {
    slug: 'adfluence-hub-campaign-workflows',
    id: '04',
    title: 'Adfluence Hub Influencer & Campaign Ops',
    subtitle: 'SMM Strategy, Content Workflows & Delivery Acceleration',
    category: 'Campaign & Growth',
    tags: ['Project Execution', 'SMM Strategy', 'Influencer Ops', 'Workflow Optimization'],
    client: 'Adfluence Hub',
    role: 'Project Execution / Influencer Marketing Intern',
    timeframe: 'Sep 2024 – Dec 2024',
    impactHeadline: '24% reduction in campaign delivery time',
    metrics: [
      { label: 'Delivery Time Reduced', value: '24%' },
      { label: 'Scope', value: 'End-to-End Campaigns' },
      { label: 'Focus', value: 'SMM & Creators' },
      { label: 'Location', value: 'India' },
    ],
    folderColor: '#f7efd8',
    folderAccent: '#b7791f',
    summary:
      'Streamlined content approvals, influencer coordination, and social media campaign workflows — cutting end-to-end campaign delivery time by 24%.',
    overview:
      'Multi-creator campaigns require tight coordination across briefs, content revisions, brand compliance, and publishing schedules.',
    problem:
      'Manual follow-ups across creators and internal stakeholders created turnaround delays between campaign briefing and go-live.',
    approach: [
      'Standardized content workflow milestones and creator briefing checklists.',
      'Coordinated cross-functional reviews between SMM strategy, content creation, and influencer rosters.',
      'Tracked campaign execution bottlenecks to streamline handoffs.',
    ],
    architectureOrFlow: [
      'SMM Strategy & Creator Shortlisting',
      'Standardized Content Briefs',
      'Review & Revision Checkpoints',
      'Synchronized Campaign Launch',
    ],
    outcomes: [
      'Improved operational efficiency across parallel creator campaigns.',
      'Reduced overall campaign delivery time by 24%.',
    ],
    tools: ['SMM Strategy', 'Campaign Trackers', 'Canva', 'Cross-Functional Coordination'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Tata Technologies',
    role: 'Business Analyst',
    client: 'Tata Motors',
    period: 'Jan 2025 – Present',
    location: 'Mumbai, India',
    type: 'primary',
    highlights: [
      'Led end-to-end delivery of 10+ enterprise analytics applications spanning ICE/EV service, vehicle tracking, customer intelligence, and warranty for Tata Motors passenger vehicles.',
      'Managed requirements via stakeholder workshops, BRDs/FRDs, user stories, acceptance criteria, process mapping, and traceability; defined 8–10 KPIs per dashboard.',
      'Worked across SQL, Databricks, Elasticsearch/Kibana, Power BI, and Tableau for multi-source analysis, dashboard development, and business validation.',
      'Supported enterprise data migration onto Databricks using Medallion Architecture (Bronze, Silver, Gold) with data mapping, ETL reconciliation, and quality checks.',
      'Led UAT, functional validation, and API/integration testing across up to 5 concurrent Agile modules in 15-day sprints — achieving 100% on-time deployments with zero escalations.',
      'Supported UI/UX transformation using Figma and emerging AI-assisted design tools; led TBEM governance reviews delivering +19% data quality and 4 hours processing time saved.',
      'Contributed to +11% CSAT, ~85% reduction in manual reporting analysis effort, and MarTech initiatives supporting 3,000+ Sierra vehicle sales.',
    ],
    tags: ['SQL', 'Databricks', 'Power BI', 'Elasticsearch/Kibana', 'Agile', 'UAT', 'Figma', 'TBEM'],
  },
  {
    company: 'Adfluence Hub',
    role: 'Project Execution / Influencer Marketing Intern',
    period: 'Sep 2024 – Dec 2024',
    location: 'Noida, India',
    type: 'internship',
    highlights: [
      'Supported digital marketing strategy, SMM strategy design, campaign execution, content workflows, and influencer coordination.',
      'Improved operational efficiency and reduced campaign delivery time by 24%.',
    ],
    tags: ['Campaign Execution', 'SMM Strategy', 'Influencer Ops', 'Workflow Design'],
  },
  {
    company: 'TecTree',
    role: 'Business Development Executive',
    period: 'Jun 2023 – Aug 2023',
    location: 'Noida, India',
    type: 'early',
    highlights: [
      'Drove business development outreach, prospect qualification, and client relationship building during MBA summer tenure.',
    ],
    tags: ['Business Development', 'Client Outreach'],
  },
  {
    company: 'GrowPartner',
    role: 'Affiliate Marketer',
    period: 'May 2020 – May 2023',
    location: 'Noida, India',
    type: 'early',
    highlights: [
      'Executed performance-driven affiliate marketing campaigns across a 3-year span alongside undergraduate and postgraduate studies.',
    ],
    tags: ['Affiliate Marketing', 'Performance Growth'],
  },
  {
    company: 'Swell',
    role: 'Podcaster',
    period: 'Feb 2022 – Nov 2022',
    location: 'Delhi, India',
    type: 'early',
    highlights: [
      'Produced and hosted audio conversations, sharpening storytelling, active listening, and vocal communication.',
    ],
    tags: ['Audio Storytelling', 'Communication'],
  },
  {
    company: 'Pubcrawlers Delhi',
    role: 'Content Writer',
    period: 'Aug 2021 – Nov 2021',
    location: 'Delhi, India',
    type: 'early',
    highlights: [
      'Authored editorial and promotional copy tailored for urban lifestyle audiences.',
    ],
    tags: ['Content Writing', 'Editorial'],
  },
  {
    company: 'International Model United Nations',
    role: 'Marketing Intern',
    period: 'Apr 2021 – May 2021',
    location: 'India',
    type: 'early',
    highlights: [
      'Supported digital outreach and delegate acquisition campaigns.',
    ],
    tags: ['Digital Outreach', 'Marketing'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Data Analytics Fundamentals', issuer: 'Databricks', category: 'Data & AI' },
  { title: 'Generative AI Fundamentals', issuer: 'Databricks', category: 'Data & AI' },
  { title: 'Prompt Engineering Fundamentals (Academy Accreditation)', issuer: 'Databricks', category: 'Data & AI' },
  { title: 'AI Agent Fundamentals (Academy Accreditation)', issuer: 'Databricks', category: 'Data & AI' },
  { title: 'AI Tools and Claude Workshop', issuer: 'Be10X', category: 'Data & AI' },
  { title: 'Introduction to SQL', issuer: 'TTL (Tata Technologies)', category: 'Data & AI' },
  { title: 'Generative AI & Prompt Engineering', issuer: 'TTL (Tata Technologies)', category: 'Data & AI' },
  { title: 'Fundamentals of Agile Methodology', issuer: 'TTL (Tata Technologies)', category: 'Agile & Delivery' },
  { title: 'Fundamentals of Product Lifecycle Management (PLM)', issuer: 'TTL (Tata Technologies)', category: 'Agile & Delivery' },
  { title: 'Lightweight Project Management for NPD', issuer: 'TTL (Tata Technologies)', category: 'Agile & Delivery' },
  { title: 'Digital Marketing Certification', issuer: 'Google', category: 'Marketing & Product' },
];

export const AWARDS = [
  {
    title: 'Champion of the Quarter',
    period: 'Q3 FY 2025–26',
    org: 'Tata Technologies',
    detail: 'Recognized for end-to-end analytics delivery excellence, governance rigor, and stakeholder trust.',
  },
  {
    title: 'Top Performer',
    period: 'Q4 FY 2025–26',
    org: 'Tata Technologies',
    detail: 'Consecutive quarterly recognition for 100% on-time multi-module Agile deployments with zero escalations.',
  },
  {
    title: 'Best in Corporate Relations Award',
    period: 'Academic & Leadership',
    org: 'Amity / Corporate Relations',
    detail: 'Awarded for interpersonal leadership, stakeholder engagement, and executive communication.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover & Frame',
    detail: 'Audit legacy reporting, interview automotive business leads, and uncover root bottlenecks across ICE/EV service, warranty, or customer journeys.',
  },
  {
    step: '02',
    title: 'Stakeholder Workshops',
    detail: 'Facilitate alignment sessions across business sponsors, data engineers, and UX teams to lock scope and decision priorities.',
  },
  {
    step: '03',
    title: 'BRD / FRD & KPIs',
    detail: 'Author clear BRDs, FRDs, process maps, and traceability matrices defining 8–10 high-signal KPIs per dashboard.',
  },
  {
    step: '04',
    title: 'Medallion Data Mapping',
    detail: 'Specify source-to-target lineage across Databricks Bronze, Silver, and Gold layers alongside SQL & Elasticsearch schemas.',
  },
  {
    step: '05',
    title: '15-Day Sprint Execution',
    detail: 'Coordinate up to 5 concurrent Agile modules in Jira with sprint-ready user stories, acceptance criteria, and Figma redesigns.',
  },
  {
    step: '06',
    title: 'API QA & Reconciliation',
    detail: 'Validate API payloads, ETL row counts, and multi-source calculations across SQL, Databricks, and Kibana before demo day.',
  },
  {
    step: '07',
    title: 'UAT & TBEM Governance',
    detail: 'Lead business user acceptance testing, drive rapid defect closure, and pass TBEM data quality governance reviews.',
  },
  {
    step: '08',
    title: 'Rollout & Impact Scale',
    detail: 'Automate recurring reporting (~85% effort reduction), track CSAT/adoption gains, and iterate on executive feedback.',
  },
];
