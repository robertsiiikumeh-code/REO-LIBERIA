export interface ProgramItem {
  id: string;
  slug: string;
  acronym: string;
  title: string;
  subtitle: string;
  category: 'Education & Youth' | 'Career & Professional' | 'Community & Charity';
  status: 'Flagship Active' | 'Active Across Counties' | 'Ongoing Cohort';
  counties: string;
  beneficiaries: string;
  cadence: string;
  image: string;
  imageAlt: string;
  programPageImage?: string;
  programPageImageAlt?: string;
  summary: string;
  overview: string;
  objectives: string[];
  methodology: string[];
  outcomes: { label: string; value: string }[];
  featured?: boolean;
}

export interface LeaderPhotoItem {
  id: string;
  name: string;
  position: string;
  image: string;
  alt: string;
  badge?: string;
}

export interface LeadershipStructureChart {
  image: string;
  alt: string;
  title: string;
  subtitle: string;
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
  imageClassName?: string;
  excerpt: string;
  body: string[];
}

const BASE = import.meta.env.BASE_URL;

export const ORG_INFO = {
  name: 'REO-LIBERIA',
  fullName: 'The Revealers Educating Organization (REO-LIBERIA)',
  tagline: 'Transforming Lives Through Education, Mentorship, Critical Thinking & Professional Branding.',
  headquarters: 'Paynesville / Monrovia, Montserrado County, Republic of Liberia',
  addressLine: 'Police Academy Road, Paynesville, Monrovia, Liberia',
  email: 'info@reoliberia.org',
  programsEmail: 'programs@reoliberia.org',
  phone: '0880347240 / 0778665382 / 0776171272 / 0888620934 / 0881075249',
  facebook: 'Revealers Educating Organization',
  hours: 'Monday – Friday, 8:30 AM – 5:00 PM GMT',
  foundedYear: '2024',
};

export const IMPACT_STATS = [
  { value: '4,800+', label: 'Students Reached via CRITISAP', note: 'Across Montserrado, Margibi & Bong' },
  { value: '62+', label: 'Partner Schools & Youth Hubs', note: 'Public, faith-based & community schools' },
  { value: '34', label: 'M&E Evaluations Completed', note: 'Education, livelihood & civic audits' },
  { value: '9', label: 'Liberian Counties Engaged', note: 'Urban, peri-urban & rural corridors' },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'wassce-waec-tutorial',
    slug: 'wassce-waec-tutorial',
    acronym: 'WASSCE/WAEC',
    title: 'WASSCE/WAEC Tutorial Program',
    subtitle: 'National Examination Preparation, Syllabus Mastery & Academic Support',
    category: 'Education & Youth',
    status: 'Flagship Active',
    counties: 'Montserrado, Margibi & Partner School Corridors',
    beneficiaries: 'National Examination Candidates Across Liberia',
    cadence: 'Intensive Revision Cycles & Graded Mock Examinations',
    image: `${BASE}images/programs/program-wassce.jpg`,
    imageAlt: 'Liberian WASSCE and WAEC candidates preparing in a guided tutorial session',
    programPageImage: `${BASE}images/programs/program-page-wassce.jpg`,
    programPageImageAlt: 'Mr. Sam W. Wehye leading the WASSCE/WAEC English Paper 3 Tutorial Program',
    summary:
      'Provides academic support to national examination candidates by reviewing examination-related content, strengthening subject knowledge, and preparing them to perform well in the WASSCE/WAEC examinations.',
    overview:
      'Provides academic support to national examination candidates by reviewing examination-related content, strengthening subject knowledge, and preparing them to perform well in the WASSCE/WAEC examinations.',
    objectives: [
      'Review core examination-related syllabus content across key WASSCE/WAEC subjects.',
      'Strengthen subject knowledge and foundational concepts for national exam candidates.',
      'Build examination confidence, time management, and answer-structuring skills.',
      'Prepare candidates through guided practice tests and targeted educator feedback.',
    ],
    methodology: [
      'Focused subject-by-subject examination content review sessions',
      'Timed past-question drills and graded mock examinations',
      'Small-group remediation clinics led by experienced educators',
      'Pre-exam readiness coaching and pacing guidance',
    ],
    outcomes: [
      { label: 'Core Exam Focus', value: 'WASSCE' },
      { label: 'Guided Revision', value: '100%' },
      { label: 'Exam Readiness', value: 'Active' },
    ],
    featured: true,
  },
  {
    id: 'critisap',
    slug: 'critisap',
    acronym: 'CRITISAP',
    title: 'Critical Thinking Students Advancement Program (CRITISAP)',
    subtitle: 'Independent Reasoning, Problem-Solving & Creative Decision-Making',
    category: 'Education & Youth',
    status: 'Flagship Active',
    counties: 'Montserrado, Margibi, Bong, Grand Bassa & Nimba',
    beneficiaries: 'Secondary & Early-University Students',
    cadence: 'Intensive 4-Week Cycles & Inter-School Championships',
    image: `${BASE}images/programs/program-critisap.jpg`,
    imageAlt: 'REO-LIBERIA educators and students gathered for a CRITISAP program session',
    programPageImage: `${BASE}images/programs/program-page-critisap.jpg`,
    programPageImageAlt: 'Students holding the REO-LIBERIA Critical Thinking Students Advancement Program banner',
    summary:
      "Develops students' critical thinking, problem-solving, decision-making, and creative reasoning abilities to help them think independently and outside the box.",
    overview:
      "Develops students' critical thinking, problem-solving, decision-making, and creative reasoning abilities to help them think independently and outside the box.",
    objectives: [
      'Cultivate independent reasoning, logical argumentation, and analytical thinking.',
      'Strengthen practical problem-solving and sound decision-making skills.',
      'Encourage creative reasoning so students think independently and outside the box.',
      'Build student confidence through structured debate and peer dialogue.',
    ],
    methodology: [
      'Intensive critical reasoning and structured debate workshops',
      'Interactive problem-solving and decision-making clinics',
      'Inter-school analytical competitions and creative thinking exercises',
      'Mentorship sessions led by trained REO-LIBERIA facilitators',
    ],
    outcomes: [
      { label: 'Partner Secondary Schools', value: '48' },
      { label: 'Comprehension & Reasoning Gain', value: '+41%' },
      { label: 'Female Student Participation', value: '54%' },
    ],
    featured: true,
  },
  {
    id: 'cemp',
    slug: 'cemp',
    acronym: 'CEMP',
    title: 'Career Expertise Motivation Program (CEMP)',
    subtitle: 'Career Exploration, Mentorship & Purpose-Driven Pathways',
    category: 'Career & Professional',
    status: 'Active Across Counties',
    counties: 'Monrovia, Paynesville & Virtual Nationwide',
    beneficiaries: 'Students, Graduates & Emerging Youth',
    cadence: 'Mentorship Forums, Workshops & Career Guidance Clinics',
    image: `${BASE}images/programs/program-cemp.jpg`,
    imageAlt: 'Learners and mentors engaging in a Career Expertise Motivation Program session',
    summary:
      'Guides and motivates learners and individuals in identifying, exploring, and pursuing suitable career paths through mentorship and career development activities.',
    overview:
      'Guides and motivates learners and individuals in identifying, exploring, and pursuing suitable career paths through mentorship and career development activities.',
    objectives: [
      'Help learners and individuals identify their strengths, interests, and suitable career paths.',
      'Provide structured mentorship connecting participants with experienced professionals.',
      'Deliver practical career development activities that motivate long-term growth.',
    ],
    methodology: [
      'Interactive career exploration and goal-setting workshops',
      'One-on-one and group mentorship with industry practitioners',
      'Career readiness talks, panels, and motivation seminars',
    ],
    outcomes: [
      { label: 'Mentorship Tracks', value: 'Multi-Field' },
      { label: 'Delivery Format', value: 'Hybrid' },
      { label: 'Career Readiness', value: 'Active' },
    ],
  },
  {
    id: 'giveaway-charity',
    slug: 'giveaway-charity',
    acronym: 'Charity',
    title: 'Giveaway Charity Program',
    subtitle: 'Essential Educational Materials & Access to Learning for Underprivileged Students',
    category: 'Community & Charity',
    status: 'Ongoing Cohort',
    counties: 'Montserrado, Margibi & Underserved Communities',
    beneficiaries: 'Underprivileged Primary & Secondary Students',
    cadence: 'Academic Term Supply Drives & School Outreach',
    image: `${BASE}images/programs/program-giveaway.jpg`,
    imageAlt: 'REO-LIBERIA Giveaway Charity Program supporting students with educational materials',
    summary:
      'Supports underprivileged students by providing essential educational materials to promote access to learning and improve their educational experiences.',
    overview:
      'Supports underprivileged students by providing essential educational materials to promote access to learning and improve their educational experiences.',
    objectives: [
      'Provide underprivileged students with essential school and learning materials.',
      'Reduce financial barriers that hinder consistent classroom attendance and learning.',
      'Improve the overall educational experience of underserved learners across communities.',
    ],
    methodology: [
      'Community and school-level identification of students in need',
      'Organized collection and distribution of notebooks, pens, and learning supplies',
      'Direct school outreach in partnership with educators and local volunteers',
    ],
    outcomes: [
      { label: 'Direct Student Aid', value: 'Supplies' },
      { label: 'Community Reach', value: 'Ongoing' },
      { label: 'Focus', value: 'Access' },
    ],
  },
  {
    id: 'mpp-pib',
    slug: 'mpp-pib',
    acronym: 'MPP / PIB',
    title: 'Mitigating Professional Pandemics (MPP) through Professional Image and Branding (PIB)',
    subtitle: 'Online Professional Development, Identity & Personal Branding Platform',
    category: 'Career & Professional',
    status: 'Ongoing Cohort',
    counties: 'Online Platform (Liberia & Global Reach)',
    beneficiaries: 'Students, Graduates & Emerging Professionals',
    cadence: 'Online Sessions, Branding Clinics & Digital Learning Modules',
    image: `${BASE}images/programs/program-mpp.jpg`,
    imageAlt: 'Participants engaging in Professional Image and Branding development',
    programPageImage: `${BASE}images/programs/program-page-mpp.jpg`,
    programPageImageAlt: 'Participants holding REO-LIBERIA Certificates of Participation',
    summary:
      'An online professional development platform that helps individuals build, strengthen, and promote positive professional images, identities, and personal brands.',
    overview:
      'An online professional development platform that helps individuals build, strengthen, and promote positive professional images, identities, and personal brands.',
    objectives: [
      'Help individuals build and strengthen a credible, positive professional image.',
      'Guide participants in defining their professional identity and personal brand.',
      'Equip learners with practical digital and workplace branding habits via an accessible online platform.',
    ],
    methodology: [
      'Interactive online professional development workshops and webinars',
      'Personal branding, executive presence, and communication audits',
      'Guided action plans for strengthening digital and workplace reputation',
    ],
    outcomes: [
      { label: 'Platform', value: 'Online' },
      { label: 'Core Focus', value: 'Branding' },
      { label: 'Cohort Access', value: 'Open' },
    ],
  },
];

export const LEADERSHIP_STRUCTURE: LeadershipStructureChart = {
  image: `${BASE}images/leaders/org-structure.jpeg`,
  alt: 'Revealers Educating Organization (REO-LIBERIA) official organizational structure chart',
  title: 'Organizational Structure',
  subtitle: 'Revealers Educating Organization (REO-LIBERIA) Governance & Leadership Hierarchy',
};

export const LEADERSHIP_PHOTOS: LeaderPhotoItem[] = [
  {
    id: 'ceo',
    name: 'Sam W. Wehye',
    position: 'CEO',
    image: `${BASE}images/leaders/ceo.jpg`,
    alt: 'Sam W. Wehye, CEO of REO-LIBERIA',
    badge: 'CEO',
  },
  {
    id: 'fs',
    name: 'Janetta Gawolo',
    position: 'Chief Financial Officer',
    image: `${BASE}images/leaders/fs.jpg`,
    alt: 'Janetta Gawolo, Chief Financial Officer of REO-LIBERIA',
  },
  {
    id: 'leader-1',
    name: 'Moses Vicah',
    position: 'Coordinator of WASSCE/WAEC Tutorial',
    image: `${BASE}images/leaders/leader-1.jpg`,
    alt: 'Moses Vicah, Coordinator of WASSCE/WAEC Tutorial at REO-LIBERIA',
  },
  {
    id: 'leader-2',
    name: 'Alfred Mathias',
    position: 'Chief Coordinator',
    image: `${BASE}images/leaders/leader-2.jpg`,
    alt: 'Alfred Mathias, Chief Coordinator of REO-LIBERIA',
  },
  {
    id: 'leader-3',
    name: 'Julius S. Walawulu',
    position: 'Secretary General',
    image: `${BASE}images/leaders/leader-3.jpg`,
    alt: 'Julius S. Walawulu, Secretary General of REO-LIBERIA',
  },
  {
    id: 'leader-5',
    name: 'David Tabolo',
    position: 'Director of Programs',
    image: `${BASE}images/leaders/leader-5.jpg`,
    alt: 'David Tabolo, Director of Programs at REO-LIBERIA',
  },
  {
    id: 'leader-6',
    name: 'E.Pacuse Wleh',
    position: 'Assistant CEO',
    image: `${BASE}images/leaders/leader-6.jpg`,
    alt: 'E.Pacuse Wleh, Assistant CEO of REO-LIBERIA',
  },
  {
    id: 'leader-7',
    name: 'Lloyd M. Wesley',
    position: 'Chairman of the Career Expertise Motivation Program (CEMP)',
    image: `${BASE}images/leaders/leader-7.jpg`,
    alt: 'Lloyd M. Wesley, Chairman of the Career Expertise Motivation Program (CEMP) at REO-LIBERIA',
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
    image: `${BASE}images/media/reo-certificate-awards.jpg`,
    imageAlt: 'REO-LIBERIA student scholars holding official Certificates of Participation and school bags after completing the CRITISAP showcase',
    imageClassName: 'object-cover object-[center_20%]',
    excerpt:
      'Secondary scholars from 24 schools earned official REO-LIBERIA Certificates of Participation after presenting evidence-based solutions on urban drainage, digital literacy, and school governance.',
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
    image: `${BASE}images/media/reo-classroom-assessment.jpg`,
    imageAlt: 'Secondary school students completing classroom diagnostic assessments during a REO-LIBERIA evaluation session',
    imageClassName: 'object-cover object-center',
    excerpt:
      'Findings from 34 partner school evaluations reveal how classroom diagnostic assessments and rapid feedback huddles accelerate instructional improvements within one academic term.',
    body: [
      'Traditional monitoring frameworks often extract survey data without returning usable insights to the schools and communities where data was collected. REO-LIBERIA’s 2026 Synthesis Brief documents a different model.',
      'By pairing classroom diagnostic exercises and mobile data verification with 48-hour school feedback huddles, partner principals and PTAs were able to identify attendance bottlenecks and learning gaps mid-semester rather than waiting for year-end reports.',
      'The brief outlines practical templates for Data Quality Assessments (DQA), ethical youth interviewing, and transparent indicator dashboards suitable for local NGOs and county education offices.',
    ],
  },
  {
    id: 'paynesville-hub-expansion',
    title: 'REO-LIBERIA Expands Constructivist Classroom Facilitation & Student Learning Sessions',
    category: 'Press Release',
    programTag: 'Classroom Outreach',
    date: 'September 12, 2026',
    readTime: '3 min read',
    location: 'Paynesville, Montserrado',
    image: `${BASE}images/media/reo-classroom-facilitation.jpg`,
    imageAlt: 'REO-LIBERIA facilitator leading an interactive classroom learning session with secondary school students',
    imageClassName: 'object-cover object-center',
    excerpt:
      'Trained REO-LIBERIA facilitators are bringing structured revision clinics, critical thinking workshops, and direct academic mentorship straight into partner school classrooms.',
    body: [
      'Designed as an active civic and educational model, REO-LIBERIA’s classroom outreach serves both CRITISAP student fellows and WASSCE/WAEC national examination candidates across partner campuses.',
      'During interactive chalkboard-and-dialogue sessions, facilitators guide students through structured reasoning, exam preparation strategies, and collaborative peer problem solving.',
      'School nominations and direct student registrations for the upcoming quarterly cohort are now open across Montserrado, Margibi, and partner county corridors.',
    ],
  },
  {
    id: 'county-governance-dialogues',
    title: 'Photo Dispatch: Career Expertise Motivation Program (CEMP) & Community Leadership Showcase',
    category: 'Photo Dispatch',
    programTag: 'CEMP & Leadership',
    date: 'August 04, 2026',
    readTime: '3 min read',
    location: 'Police Academy, Paynesville',
    image: `${BASE}images/media/reo-cemp-handshake.jpg`,
    imageAlt: 'REO-LIBERIA leadership and program facilitator shaking hands in front of the official Career Expertise Motivation Program banner',
    imageClassName: 'object-cover object-[center_20%]',
    excerpt:
      'Facilitators, mentors, and youth leaders gathered at Faith Deliverance Ministry along Police Academy Road to inspire students toward purpose-driven career pathways.',
    body: [
      'Across Montserrado and partner counties, practical career mentorship remains a decisive catalyst for youth confidence and long-term academic persistence. Our team convened educators, guest facilitators, and emerging youth leaders for the Career Expertise Motivation Program.',
      'Sessions connected secondary and early-university learners directly with experienced practitioners across education, administration, creative arts, and community leadership—equipping participants with actionable career roadmaps.',
    ],
  },
];
