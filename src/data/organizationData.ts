export interface ProgramItem {
  id: string;
  slug: string;
  acronym: string;
  title: string;
  subtitle: string;
  category: 'Education & Youth' | 'Evidence & M&E' | 'Governance & Community';
  status: 'Flagship Active' | 'Active Across Counties' | 'Ongoing Cohort';
  counties: string;
  beneficiaries: string;
  cadence: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  objectives: string[];
  methodology: string[];
  outcomes: { label: string; value: string }[];
  featured?: boolean;
}

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  department: 'Executive Leadership' | 'Programs & M&E' | 'Advisory Board';
  tenure: string;
  location: string;
  initials: string;
  accentColor: string;
  bio: string;
  focusAreas: string[];
  education: string;
}

export interface MediaItem {
  id: string;
  title: string;
  category: 'Field Story' | 'M&E Brief' | 'Press Release' | 'Photo Dispatch';
  programTag: string;
  date: string;
  readTime: string;
  location: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  body: string[];
}

export const ORG_INFO = {
  name: 'RIO Liberia',
  fullName: 'Resourceful Impact & Advancement Organization — Liberia',
  tagline: 'Advancing Critical Thinking, Youth Leadership & Evidence-Based Impact Across Liberia.',
  headquarters: 'Paynesville / Monrovia, Montserrado County, Republic of Liberia',
  addressLine: 'Police Academy Road, Paynesville, Monrovia, Liberia',
  email: 'info@rioliberia.org',
  programsEmail: 'programs@rioliberia.org',
  phone: '+231 77 000 4120',
  hours: 'Monday – Friday, 8:30 AM – 5:00 PM GMT',
  foundedYear: '2018',
};

export const IMPACT_STATS = [
  { value: '4,800+', label: 'Students Reached via CRITISAP', note: 'Across Montserrado, Margibi & Bong' },
  { value: '62+', label: 'Partner Schools & Youth Hubs', note: 'Public, faith-based & community schools' },
  { value: '34', label: 'M&E Evaluations Completed', note: 'Education, livelihood & civic audits' },
  { value: '9', label: 'Liberian Counties Engaged', note: 'Urban, peri-urban & rural corridors' },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'critisap',
    slug: 'critisap',
    acronym: 'CRITISAP',
    title: 'Critical Thinking Students Advancement Program',
    subtitle: 'Flagship Constructivist Learning, Analytical Debate & Innovation Challenge',
    category: 'Education & Youth',
    status: 'Flagship Active',
    counties: 'Montserrado, Margibi, Bong, Grand Bassa & Nimba',
    beneficiaries: '4,800+ Secondary & Early-University Students',
    cadence: 'Intensive 4-Week Cycles & Inter-School Championships',
    image: '/images/hero-critisap.jpg',
    imageAlt: 'Liberian students collaborating in a CRITISAP critical thinking seminar',
    summary:
      'CRITISAP strengthens students’ analytical reasoning, constructivist problem-solving, and creative civic expression through intensive mentorship, structured debate, and real-world community challenge labs.',
    overview:
      'Moving beyond rote memorization, the Critical Thinking Students Advancement Program (CRITISAP) immerses Liberian youth in rigorous inquiry, Socratic dialogue, and collaborative solution design. Participating schools form student advancement fellows who tackle local civic, environmental, and educational challenges through evidence-backed arguments and prototype pitches.',
    objectives: [
      'Cultivate independent reasoning, logical argumentation, and media literacy among secondary school students.',
      'Replace passive memorization with constructivist, inquiry-led peer workshops and mentor clinics.',
      'Connect high-potential youth across diverse Liberian counties through annual critical-thinking exhibitions.',
      'Build student confidence in public speaking, ethical leadership, and collaborative teamwork.',
    ],
    methodology: [
      '4-week intensive critical reasoning & structured debate bootcamps',
      'Weekly campus mentorship sessions led by trained university fellows',
      'Inter-school analytical essay, case-study & civic innovation tournaments',
      'Pre- and post-cohort critical thinking rubric assessments',
    ],
    outcomes: [
      { label: 'Partner Secondary Schools', value: '48' },
      { label: 'Comprehension & Reasoning Gain', value: '+41%' },
      { label: 'Female Student Participation', value: '54%' },
    ],
    featured: true,
  },
  {
    id: 'monitoring-evaluation',
    slug: 'monitoring-and-evaluation',
    acronym: 'M&E / MEAL',
    title: 'Monitoring, Evaluation, Accountability & Learning',
    subtitle: 'Evidence Systems, Impact Audits & Results-Based Management Across Liberia',
    category: 'Evidence & M&E',
    status: 'Active Across Counties',
    counties: 'Nationwide (9 Counties)',
    beneficiaries: '34 Development Programs, NGOs & School Networks',
    cadence: 'Continuous Field Data Cycles & Quarterly Impact Audits',
    image: '/images/monitoring-evaluation.jpg',
    imageAlt: 'RIO Liberia M&E specialists reviewing survey data with local school leaders',
    summary:
      'Our Monitoring & Evaluation practice equips educational institutions, NGOs, and community partners with rigorous baseline surveys, digital field data collection, and actionable learning dashboards.',
    overview:
      'Development initiatives thrive when decisions are grounded in honest, high-resolution field evidence. RIO Liberia’s M&E unit designs comprehensive Results-Based Management (RBM) frameworks, logical frameworks, and participatory evaluation cycles that elevate local community voices alongside quantitative rigor.',
    objectives: [
      'Design tailored Theory of Change, Logframe, and KPI tracking architectures for social-impact partners.',
      'Deploy mobile-first digital data collection (ODK / KoboToolbox) with strict Data Quality Assessments (DQA).',
      'Conduct independent baseline, midline, and endline evaluations for education and livelihood interventions.',
      'Translate complex field data into accessible learning briefs for communities, donors, and ministries.',
    ],
    methodology: [
      'Mixed-methods field surveys, focus group discussions & key informant interviews',
      'Geo-tagged school & community verification protocols',
      'Participatory community scorecards and feedback loops',
      'Interactive quarterly learning reviews with program implementers',
    ],
    outcomes: [
      { label: 'Evaluations Delivered', value: '34' },
      { label: 'Field Enumerators Trained', value: '185' },
      { label: 'Data Audit Accuracy Rate', value: '98.4%' },
    ],
    featured: true,
  },
  {
    id: 'youth-civic-leadership',
    slug: 'youth-civic-leadership',
    acronym: 'YCLA',
    title: 'Youth Civic & Ethical Leadership Academy',
    subtitle: 'Preparing Liberia’s Next Generation of Accountable Civic Stewards',
    category: 'Governance & Community',
    status: 'Ongoing Cohort',
    counties: 'Montserrado, Bong & Lofa',
    beneficiaries: '920 Young Civic Fellows',
    cadence: '12-Week Fellowship & Community Action Micro-Projects',
    image: '/images/leadership-team.jpg',
    imageAlt: 'Young civic leaders in a collaborative strategy dialogue in Monrovia',
    summary:
      'YCLA bridges youth ambition and public accountability through applied governance workshops, ethical decision-making seminars, and supervised community action projects.',
    overview:
      'Young Liberians make up the vibrant majority of the nation’s population, yet often face barriers to meaningful civic participation. YCLA equips emerging youth leaders aged 18–26 with practical tools in policy analysis, community mobilization, transparent project budgeting, and peaceful consensus building.',
    objectives: [
      'Strengthen youth understanding of local governance structures, national budget literacy, and civic rights.',
      'Foster cross-county peer networks committed to transparent, service-oriented leadership.',
      'Support fellow-led micro-initiatives addressing neighborhood sanitation, literacy, and youth mentorship.',
    ],
    methodology: [
      'Interactive civic clinics with municipal practitioners and legal educators',
      'Team-based community diagnostics and micro-project execution',
      'Peer accountability circles and public showcase forums',
    ],
    outcomes: [
      { label: 'Community Projects Launched', value: '42' },
      { label: 'Graduated Civic Fellows', value: '920' },
      { label: 'Municipal Dialogues Hosted', value: '28' },
    ],
  },
  {
    id: 'constructivist-educator-institute',
    slug: 'constructivist-educator-institute',
    acronym: 'CEI',
    title: 'Constructivist Educator & Pedagogy Institute',
    subtitle: 'Upskilling Liberian Teachers in Inquiry-Based & Student-Centered Instruction',
    category: 'Education & Youth',
    status: 'Active Across Counties',
    counties: 'Montserrado, Margibi & Grand Bassa',
    beneficiaries: '640+ Classroom Educators & Principals',
    cadence: 'Term-Break Intensives & In-Class Peer Coaching',
    image: '/images/community-impact.jpg',
    imageAlt: 'Educator guiding youth in a sunlit constructivist learning hub',
    summary:
      'Working hand-in-hand with CRITISAP, CEI trains classroom teachers in constructivist pedagogy, formative assessment, and critical-thinking lesson design.',
    overview:
      'Sustainable classroom transformation requires empowering teachers. The Constructivist Educator Institute partners directly with school administrators and classroom teachers to modernize lesson facilitation—shifting classrooms toward active inquiry, diagnostic questioning, and inclusive student participation.',
    objectives: [
      'Equip teachers with practical critical-thinking rubrics and interactive lesson plans aligned with national curricula.',
      'Establish school-based Communities of Practice for ongoing peer observation and feedback.',
      'Support low-cost, high-engagement classroom learning materials for resource-constrained schools.',
    ],
    methodology: [
      'Hands-on pedagogical labs and micro-teaching simulations',
      'Bi-weekly instructional coaching visits by master educators',
      'Open-access Liberian classroom activity toolkits',
    ],
    outcomes: [
      { label: 'Teachers Certified', value: '640+' },
      { label: 'Classroom Observation Score Lift', value: '+36%' },
      { label: 'Active Teacher Circles', value: '24' },
    ],
  },
  {
    id: 'digital-research-literacy',
    slug: 'digital-research-literacy',
    acronym: 'DRLL',
    title: 'Digital & Applied Research Literacy Lab',
    subtitle: 'Bridging Information Literacy, Data Fluency & Youth Innovation',
    category: 'Education & Youth',
    status: 'Ongoing Cohort',
    counties: 'Paynesville, Monrovia & Kakata',
    beneficiaries: '1,150+ Youth & First-Year Scholars',
    cadence: '8-Week Modular Labs & Applied Capstone Research',
    image: '/images/community-impact.jpg',
    imageAlt: 'Liberian youth practicing digital research and data literacy on laptops',
    summary:
      'DRLL builds foundational digital fluency, source verification, and beginner data analysis skills so Liberian youth can thrive in modern academic and workplace ecosystems.',
    overview:
      'Access to information alone does not create opportunity without the analytical ability to verify, synthesize, and communicate it. Our Digital & Applied Research Literacy Lab trains students and young professionals in responsible digital citizenship, spreadsheet analysis, fact-checking, and structured research writing.',
    objectives: [
      'Combat misinformation through structured source-evaluation and evidence-verification drills.',
      'Teach practical productivity, spreadsheet modeling, and survey interpretation skills.',
      'Guide youth cohorts to publish community mini-research briefs on local education and livelihood trends.',
    ],
    methodology: [
      'Guided laptop labs and offline-capable learning modules',
      'Fact-checking sprints and evidence synthesis workshops',
      'Youth-authored community research capstone publications',
    ],
    outcomes: [
      { label: 'Youth Lab Graduates', value: '1,150' },
      { label: 'Student Research Briefs', value: '75' },
      { label: 'Hub Access Days / Year', value: '240' },
    ],
  },
  {
    id: 'community-resilience-governance',
    slug: 'community-resilience-governance',
    acronym: 'CRGI',
    title: 'Community Resilience & Inclusive Governance',
    subtitle: 'Strengthening Local Accountability, PTA Engagement & Climate-Aware Planning',
    category: 'Governance & Community',
    status: 'Active Across Counties',
    counties: 'Bong, Nimba, Grand Bassa & Rivercess',
    beneficiaries: '38 Rural & Peri-Urban Communities',
    cadence: 'Quarterly Town Halls & Participatory Scorecards',
    image: '/images/monitoring-evaluation.jpg',
    imageAlt: 'Community elders and educators reviewing governance priorities outdoors',
    summary:
      'CRGI connects school governance committees, local leaders, and youth groups to monitor local service delivery and foster resilient, inclusive community planning.',
    overview:
      'By pairing community dialogue with transparent Monitoring & Evaluation tools, CRGI empowers residents—especially women and youth—to track public service milestones, strengthen Parent-Teacher Associations (PTAs), and co-design practical neighborhood resilience plans.',
    objectives: [
      'Activate participatory community scorecards for local education and public service feedback.',
      'Build inclusive leadership roles for women and youth within community development councils.',
      'Integrate climate-resilient school and livelihood awareness into local planning dialogues.',
    ],
    methodology: [
      'Facilitated multi-stakeholder town-hall convenings',
      'Visual community scorecard dashboards in accessible local formats',
      'Joint action-plan follow-ups every 90 days',
    ],
    outcomes: [
      { label: 'Communities Engaged', value: '38' },
      { label: 'Active PTA Action Plans', value: '52' },
      { label: 'Women & Youth Delegates', value: '61%' },
    ],
  },
];

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'kollie-weah',
    name: 'Dr. Emmanuel T. Kollie',
    role: 'Executive Director & Co-Founder',
    department: 'Executive Leadership',
    tenure: 'Since 2018',
    location: 'Paynesville, Monrovia',
    initials: 'EK',
    accentColor: 'bg-[#155E4B] text-white',
    bio: 'An educational strategist and development practitioner with over 14 years leading youth empowerment and curriculum reform across West Africa. Dr. Kollie spearheaded the founding framework of CRITISAP to challenge passive learning and nurture independent Liberian thinkers.',
    focusAreas: ['Strategic Vision', 'Constructivist Education', 'Institutional Partnerships'],
    education: 'Ph.D. Educational Leadership & Policy; M.Ed. Curriculum Studies',
  },
  {
    id: 'johnson-flomo',
    name: 'Hawa M. Johnson-Flomo',
    role: 'Director of Monitoring, Evaluation & Learning',
    department: 'Programs & M&E',
    tenure: 'Since 2019',
    location: 'Monrovia, Montserrado',
    initials: 'HJ',
    accentColor: 'bg-[#C86D2D] text-white',
    bio: 'A quantitative and participatory evaluation specialist who oversees RIO Liberia’s national M&E practice. Hawa has directed 30+ baseline/endline evaluations and pioneered mobile Data Quality Assessment standards across nine counties.',
    focusAreas: ['Results-Based Management', 'Mixed-Methods Research', 'Data Quality Audits'],
    education: 'M.Sc. Applied Statistics & Development Economics, University of Liberia',
  },
  {
    id: 'kpadeh-nyumah',
    name: 'Samuel B. Kpadeh',
    role: 'Head of CRITISAP & Youth Advancement',
    department: 'Programs & M&E',
    tenure: 'Since 2020',
    location: 'Paynesville & Kakata',
    initials: 'SK',
    accentColor: 'bg-[#0D2B24] text-white',
    bio: 'A celebrated debate coach and youth mentor, Samuel coordinates inter-school CRITISAP competitions, university mentor fellowships, and critical reasoning workshops across 48 partner secondary schools.',
    focusAreas: ['CRITISAP Curriculum', 'Youth Debate & Rhetoric', 'School Partnerships'],
    education: 'M.A. Public Policy & Youth Development',
  },
  {
    id: 'sirleaf-dahn',
    name: 'Patience N. Sirleaf-Dahn',
    role: 'Director of Operations, Finance & Governance',
    department: 'Executive Leadership',
    tenure: 'Since 2018',
    location: 'Monrovia, Montserrado',
    initials: 'PS',
    accentColor: 'bg-[#1B785F] text-white',
    bio: 'Patience anchors RIO Liberia’s fiduciary integrity, donor compliance, and multi-county logistics. Under her stewardship, the organization maintains clean annual independent audits and transparent grant reporting.',
    focusAreas: ['Grant Compliance', 'Fiduciary Transparency', 'County Field Operations'],
    education: 'MBA Finance & Nonprofit Accounting; CPA (Liberia)',
  },
  {
    id: 'togba-saydee',
    name: 'Rev. Morris G. Togba',
    role: 'Chair, Board of Advisors',
    department: 'Advisory Board',
    tenure: 'Since 2019',
    location: 'Gbarnga, Bong County',
    initials: 'MT',
    accentColor: 'bg-[#8F4A1C] text-white',
    bio: 'A veteran civic educator and community mediator in central Liberia, Rev. Togba advises RIO Liberia on rural school outreach, ethical governance, and inter-county stakeholder trust.',
    focusAreas: ['Civic Ethics', 'Rural Outreach', 'Board Governance'],
    education: 'M.Div. & B.A. Sociology, Cuttington University',
  },
  {
    id: 'coleman-kroma',
    name: 'Dr. Comfort V. Coleman',
    role: 'Advisory Board Member — Research & Gender Equity',
    department: 'Advisory Board',
    tenure: 'Since 2021',
    location: 'Monrovia & Diaspora Liaison',
    initials: 'CC',
    accentColor: 'bg-[#2C5E53] text-white',
    bio: 'A higher-education researcher specializing in girls’ STEM retention and inclusive pedagogy across Mano River Union states. Dr. Coleman reviews RIO Liberia’s gender equity metrics and academic publications.',
    focusAreas: ['Gender Inclusion', 'Academic Rigor', 'Regional Research'],
    education: 'Ed.D. International & Comparative Education',
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'critisap-2026-finals',
    title: 'Over 600 Students Compete in 2026 CRITISAP Regional Critical Thinking Showcase',
    category: 'Field Story',
    programTag: 'CRITISAP',
    date: 'November 18, 2026',
    readTime: '4 min read',
    location: 'Paynesville & Kakata',
    image: '/images/hero-critisap.jpg',
    imageAlt: 'Students debating and collaborating at the CRITISAP showcase',
    excerpt:
      'Secondary scholars from 24 schools presented evidence-based solutions on urban drainage, digital literacy, and school governance during the four-week advancement finals.',
    body: [
      'Held across partner campuses in Paynesville and Kakata, this year’s CRITISAP Regional Showcase highlighted how structured critical-thinking mentorship transforms student confidence and analytical depth.',
      'Over four intensive weeks, student teams moved from foundational logic and fallacy recognition to original field research and live policy defense before educators and community leaders.',
      'Independent evaluators recorded a 41% average improvement in structured argumentation scores between Day 1 diagnostic assessments and final team presentations, with female students comprising 54% of top-tier finalists.',
    ],
  },
  {
    id: 'me-annual-synthesis-2026',
    title: '2026 M&E Synthesis Brief: Closing the Data-to-Decision Loop in Liberian Classrooms',
    category: 'M&E Brief',
    programTag: 'Monitoring & Evaluation',
    date: 'October 29, 2026',
    readTime: '6 min read',
    location: 'Nationwide (9 Counties)',
    image: '/images/monitoring-evaluation.jpg',
    imageAlt: 'M&E specialists validating tablet survey metrics with local principals',
    excerpt:
      'Findings from 34 partner evaluations reveal how participatory community scorecards and rapid digital feedback accelerate instructional improvements within one academic term.',
    body: [
      'Traditional monitoring frameworks often extract survey data without returning usable insights to the schools and communities where data was collected. RIO Liberia’s 2026 Synthesis Brief documents a different model.',
      'By pairing mobile ODK data verification with 48-hour school feedback huddles, partner principals and PTAs were able to identify attendance bottlenecks and textbook gaps mid-semester rather than waiting for year-end reports.',
      'The brief outlines practical templates for Data Quality Assessments (DQA), ethical youth interviewing, and transparent indicator dashboards suitable for local NGOs and county education offices.',
    ],
  },
  {
    id: 'paynesville-hub-expansion',
    title: 'RIO Liberia Opens Expanded Youth Research & Constructivist Learning Hub in Paynesville',
    category: 'Press Release',
    programTag: 'Digital & Research Lab',
    date: 'September 12, 2026',
    readTime: '3 min read',
    location: 'Paynesville, Montserrado',
    image: '/images/community-impact.jpg',
    imageAlt: 'Students working with laptops and science models inside the Paynesville hub',
    excerpt:
      'The solar-supported learning space provides weekend access to research mentorship, debate practice rooms, and offline digital libraries for neighboring public schools.',
    body: [
      'Designed as an open civic and educational commons, the expanded Paynesville hub serves both CRITISAP student fellows and educators enrolled in the Constructivist Educator Institute.',
      'Equipped with solar backup power, 28 workstations, and curated reference collections, the facility guarantees uninterrupted study hours for students preparing for national examinations and regional research capstones.',
      'Community registration for the upcoming quarterly cohort is now open via school nominations and direct youth applications.',
    ],
  },
  {
    id: 'county-governance-dialogues',
    title: 'Photo Dispatch: Multi-Stakeholder School Governance Dialogues Across Bong & Nimba',
    category: 'Photo Dispatch',
    programTag: 'Community Resilience',
    date: 'August 04, 2026',
    readTime: '3 min read',
    location: 'Gbarnga & Ganta',
    image: '/images/leadership-team.jpg',
    imageAlt: 'RIO Liberia leadership and community partners planning county outreach',
    excerpt:
      'Principals, PTA mothers, youth representatives, and county coordinators co-created transparent 90-day improvement commitments across 16 rural schools.',
    body: [
      'Across Bong and Nimba counties, community ownership remains the decisive factor behind durable educational outcomes. Our field team facilitated 16 participatory scorecard sessions connecting parents directly with school leadership.',
      'Each session concluded with a signed, publicly posted 90-day action charter covering girls’ retention, classroom learning materials, and safe water access—tracked jointly by youth monitors and PTA officers.',
    ],
  },
];
