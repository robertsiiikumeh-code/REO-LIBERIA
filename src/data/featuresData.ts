export interface CountyImpact {
  id: string;
  name: string;
  capital: string;
  students: number;
  schools: number;
  evaluations: number;
  programs: string[];
  highlight: string;
  cx: number;
  cy: number;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  programId: string;
  programTag: string;
  dateISO: string;
  displayDate: string;
  time: string;
  location: string;
  description: string;
  spots: string;
}

export interface StudyResource {
  id: string;
  programId: string;
  title: string;
  category: 'WASSCE/WAEC' | 'CRITISAP' | 'CEMP' | 'Giveaway Charity' | 'MPP / PIB';
  format: string;
  pages: string;
  summary: string;
  highlights: string[];
  filename?: string;
  pdfUrl?: string;
}

export interface QuizQuestion {
  id: string;
  topic: 'Critical Thinking' | 'WASSCE Logic' | 'Evidence & M&E';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  program: string;
}

export interface VideoHighlight {
  id: string;
  title: string;
  duration: string;
  category: string;
  date: string;
  thumbnail: string;
  summary: string;
  facebookUrl: string;
}

const BASE = import.meta.env.BASE_URL;

export const COUNTY_IMPACTS: CountyImpact[] = [
  {
    id: 'montserrado',
    name: 'Montserrado County',
    capital: 'Paynesville & Monrovia (HQ)',
    students: 1950,
    schools: 24,
    evaluations: 12,
    programs: ['WASSCE/WAEC', 'CRITISAP', 'CEMP', 'MPP / PIB'],
    highlight: 'Headquarters hub hosting weekend CRITISAP debate clinics, WASSCE/WAEC tutorials, and CEMP mentorship.',
    cx: 138,
    cy: 175,
  },
  {
    id: 'margibi',
    name: 'Margibi County',
    capital: 'Kakata',
    students: 780,
    schools: 11,
    evaluations: 5,
    programs: ['WASSCE/WAEC', 'CRITISAP', 'Giveaway Charity'],
    highlight: 'Kakata secondary school corridor participating in WASSCE/WAEC tutorials and CRITISAP championships.',
    cx: 178,
    cy: 185,
  },
  {
    id: 'bong',
    name: 'Bong County',
    capital: 'Gbarnga',
    students: 690,
    schools: 9,
    evaluations: 6,
    programs: ['CRITISAP', 'CEMP', 'Giveaway Charity'],
    highlight: 'Active student critical thinking workshops, career mentorship sessions, and educational outreach.',
    cx: 215,
    cy: 145,
  },
  {
    id: 'grand-bassa',
    name: 'Grand Bassa County',
    capital: 'Buchanan',
    students: 520,
    schools: 7,
    evaluations: 4,
    programs: ['CRITISAP', 'WASSCE/WAEC', 'CEMP'],
    highlight: 'Secondary student mentorship, exam preparation, and coastal community learning outreach.',
    cx: 205,
    cy: 225,
  },
  {
    id: 'nimba',
    name: 'Nimba County',
    capital: 'Ganta & Sanniquellie',
    students: 460,
    schools: 6,
    evaluations: 4,
    programs: ['CRITISAP', 'CEMP', 'MPP / PIB'],
    highlight: 'Northern corridor student mentorship camps, critical thinking sessions, and online branding workshops.',
    cx: 275,
    cy: 148,
  },
  {
    id: 'lofa',
    name: 'Lofa County',
    capital: 'Voinjama',
    students: 220,
    schools: 3,
    evaluations: 2,
    programs: ['CEMP', 'MPP / PIB'],
    highlight: 'Career guidance mentorship and online professional image and branding development.',
    cx: 195,
    cy: 78,
  },
  {
    id: 'rivercess',
    name: 'Rivercess County',
    capital: 'Cestos City',
    students: 180,
    schools: 2,
    evaluations: 1,
    programs: ['Giveaway Charity', 'WASSCE/WAEC'],
    highlight: 'Educational supply drives and academic support for underprivileged students.',
    cx: 252,
    cy: 258,
  },
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'critisap-2027-cohort-1',
    title: 'CRITISAP 2027 Cohort 1 — Intensive Critical Thinking Bootcamp',
    programId: 'critisap',
    programTag: 'CRITISAP',
    dateISO: '2027-01-16T09:00:00Z',
    displayDate: 'January 16, 2027',
    time: '9:00 AM – 2:00 PM GMT',
    location: 'Paynesville Learning Hub, Police Academy Road',
    description:
      'Four-week constructivist reasoning, structured debate, and civic problem-solving fellowship for senior secondary students.',
    spots: '60 Student Seats Open',
  },
  {
    id: 'wassce-prep-2027',
    title: 'WASSCE / WAEC Intensive Revision & Mock Exam Series',
    programId: 'wassce-waec-tutorial',
    programTag: 'WASSCE / WAEC',
    dateISO: '2027-02-06T08:30:00Z',
    displayDate: 'February 6, 2027',
    time: '8:30 AM – 1:30 PM GMT',
    location: 'Montserrado & Kakata Partner Campuses',
    description:
      'Focused mathematics, English language, and sciences review led by REO-LIBERIA educators with graded mock diagnostics.',
    spots: '120 Candidate Slots',
  },
  {
    id: 'cemp-career-day-2027',
    title: 'Career Expertise Motivation Program (CEMP) Youth Summit',
    programId: 'cemp',
    programTag: 'CEMP & Branding',
    dateISO: '2027-02-27T10:00:00Z',
    displayDate: 'February 27, 2027',
    time: '10:00 AM – 3:00 PM GMT',
    location: 'Monrovia & Virtual Livestream',
    description:
      'Mentorship panels, CV/personal branding clinics, and career path mapping for secondary and early-university youth.',
    spots: 'Open Registration',
  },
  {
    id: 'giveaway-charity-2027',
    title: 'Back-to-Term Giveaway Charity & Notebook Distribution Drive',
    programId: 'giveaway-charity',
    programTag: 'Giveaway Charity',
    dateISO: '2027-03-13T09:30:00Z',
    displayDate: 'March 13, 2027',
    time: '9:30 AM – 1:00 PM GMT',
    location: 'Selected Underprivileged Schools, Montserrado & Margibi',
    description:
      'Distributing composition notebooks, pens, and learning packs to underprivileged primary and junior high learners.',
    spots: 'Volunteers & Donors Welcome',
  },
];

export const STUDY_RESOURCES: StudyResource[] = [
  {
    id: 'wassce-waec-tutorial-resource',
    programId: 'wassce-waec-tutorial',
    title: 'WASSCE/WAEC Tutorial Program',
    category: 'WASSCE/WAEC',
    format: 'PDF Revision Pack',
    pages: '4 Pages',
    summary:
      'Provides academic support to national examination candidates by reviewing examination-related content, strengthening subject knowledge, and preparing them to perform well in the WASSCE/WAEC examinations.',
    highlights: [
      'Four-Pillar WASSCE High-Score System & 12-week countdown schedule',
      'Exam-hall time allocation protocols for Paper 1, Paper 2, English & Practicals',
      'WAEC command words guide, weekly timetable & pre-exam readiness checklist',
    ],
    filename: 'REO-LIBERIA-WASSCE-WAEC-Revision-Pack.pdf',
    pdfUrl: `${BASE}resources/REO-LIBERIA-WASSCE-WAEC-Revision-Pack.pdf`,
  },
  {
    id: 'critisap-resource',
    programId: 'critisap',
    title: 'Critical Thinking Students Advancement Program (CRITISAP)',
    category: 'CRITISAP',
    format: 'PDF Study Guide',
    pages: '3 Pages',
    summary:
      "Develops students' critical thinking, problem-solving, decision-making, and creative reasoning abilities to help them think independently and outside the box.",
    highlights: [
      'The 8 Stages of CRITISAP Analysis (Clarify to Position)',
      'Anatomy of a sound argument: Claim, Grounds, Warrant, Qualifier & Rebuttal',
      'Logical fallacies diagnostic matrix & drafting self-review checklist',
    ],
    filename: 'REO-LIBERIA-CRITISAP-Critical-Thinking-Guide.pdf',
    pdfUrl: `${BASE}resources/REO-LIBERIA-CRITISAP-Critical-Thinking-Guide.pdf`,
  },
  {
    id: 'cemp-resource',
    programId: 'cemp',
    title: 'Career Expertise Motivation Program (CEMP)',
    category: 'CEMP',
    format: 'Program Resource',
    pages: 'Mentorship & Guidance',
    summary:
      'Guides and motivates learners and individuals in identifying, exploring, and pursuing suitable career paths through mentorship and career development activities.',
    highlights: [
      'Guided career path identification and personal strengths exploration',
      'Structured mentorship sessions with experienced professionals',
      'Career development workshops and motivational goal-setting activities',
    ],
  },
  {
    id: 'giveaway-charity-resource',
    programId: 'giveaway-charity',
    title: 'Giveaway Charity Program',
    category: 'Giveaway Charity',
    format: 'Program Resource',
    pages: 'Student Support',
    summary:
      'Supports underprivileged students by providing essential educational materials to promote access to learning and improve their educational experiences.',
    highlights: [
      'Distribution of essential notebooks, pens, and classroom learning supplies',
      'Direct educational support for underprivileged students and partner schools',
      'Community outreach initiatives promoting equal access to learning',
    ],
  },
  {
    id: 'mpp-pib-resource',
    programId: 'mpp-pib',
    title: 'Mitigating Professional Pandemics (MPP) through Professional Image and Branding (PIB)',
    category: 'MPP / PIB',
    format: 'PDF Starter Workbook',
    pages: '3 Pages',
    summary:
      'An online professional development platform that helps individuals build, strengthen, and promote positive professional images, identities, and personal brands.',
    highlights: [
      'Worksheet A: Brand Identity & 30-Second Positioning Pitch Canvas',
      'Worksheet B: Executive Presence & Communication Audit',
      'Digital brand hygiene checklist & 30-day implementation plan',
    ],
    filename: 'REO-LIBERIA-PIB-Starter-Workbook.pdf',
    pdfUrl: `${BASE}resources/REO-LIBERIA-PIB-Starter-Workbook.pdf`,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Critical Thinking',
    question:
      'A speaker argues: "Everyone in my neighborhood agrees this policy is bad, so it must be wrong." Which logical fallacy is being used?',
    options: [
      'Bandwagon Fallacy (Appeal to Popularity)',
      'Cause-and-Effect Proof',
      'Empirical Verification',
      'Statistical Sampling',
    ],
    correctIndex: 0,
    explanation:
      'Popularity alone does not prove truth or validity. Critical thinkers evaluate the evidence behind a claim rather than how many people repeat it.',
  },
  {
    id: 'q2',
    topic: 'Evidence & M&E',
    question:
      'Why does REO-LIBERIA conduct a baseline assessment before starting a CRITISAP school cohort?',
    options: [
      'To rank students permanently on Day 1',
      'To measure starting skill levels so post-program growth can be verified objectively',
      'To replace classroom teachers',
      'To reduce the number of participating schools',
    ],
    correctIndex: 1,
    explanation:
      'Baseline data establishes a clear starting point, enabling honest comparison with endline results to measure true learning gains.',
  },
  {
    id: 'q3',
    topic: 'WASSCE Logic',
    question:
      'In a WASSCE argumentative essay, what makes a body paragraph most persuasive to examiners?',
    options: [
      'Repeating the same opinion in three different sentences',
      'Using complex words even if they do not fit the context',
      'Stating a clear topic claim, supporting it with specific evidence/examples, and addressing counterpoints',
      'Writing without paragraph breaks to save space',
    ],
    correctIndex: 2,
    explanation:
      'Strong academic arguments follow Claim → Evidence → Reasoning and respectfully anticipate counter-arguments.',
  },
  {
    id: 'q4',
    topic: 'Critical Thinking',
    question:
      'Before sharing a viral news post on social media about a school or community issue, what is the best first step?',
    options: [
      'Share it immediately so others can react',
      'Verify the original source, date, and corroborating evidence from credible outlets',
      'Read only the headline and assume it is accurate',
      'Check how many likes the post has',
    ],
    correctIndex: 1,
    explanation:
      'Source verification and lateral reading protect communities from misinformation and strengthen civic dialogue.',
  },
  {
    id: 'q5',
    topic: 'Evidence & M&E',
    question:
      'Which approach best reflects constructivist learning as practiced in REO-LIBERIA workshops?',
    options: [
      'Students passively memorize notes without asking questions',
      'Students actively inquire, debate real community problems, and build solutions with mentor guidance',
      'Only the top student speaks while others listen silently',
      'Skipping feedback until the end of the academic year',
    ],
    correctIndex: 1,
    explanation:
      'Constructivism centers active inquiry, dialogue, and real-world problem solving so learners deeply internalize concepts.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'CRITISAP changed how I approach exams and public speaking. Instead of memorizing notes word for word, I learned how to analyze questions, defend my ideas with evidence, and lead my school debate club.',
    author: 'Martha K. Kollie',
    role: 'CRITISAP Student Fellow',
    location: 'Paynesville, Montserrado',
    program: 'CRITISAP',
  },
  {
    id: 't2',
    quote:
      'REO-LIBERIA’s participatory M&E feedback huddles gave our administration clear, practical insights mid-semester. Our teachers immediately adjusted lesson facilitation and student engagement rose sharply.',
    author: 'Principal Emmanuel D. Flomo',
    role: 'Partner Secondary School Principal',
    location: 'Kakata, Margibi County',
    program: 'Monitoring & Evaluation',
  },
  {
    id: 't3',
    quote:
      'Receiving composition notebooks and mentorship through the Giveaway Charity and WASSCE Tutorial sessions gave my younger brother confidence going into his national exams.',
    author: 'Hawa S. Kamara',
    role: 'Parent & PTA Representative',
    location: 'Gbarnga, Bong County',
    program: 'WASSCE & Giveaway Charity',
  },
  {
    id: 't4',
    quote:
      'Through the Career Expertise Motivation Program and Professional Image & Branding sessions, I refined my CV, clarified my career path in public health, and secured my first internship.',
    author: 'Prince T. Nagbe',
    role: 'Youth Fellow & Early-Career Mentee',
    location: 'Monrovia, Montserrado',
    program: 'CEMP / PIB',
  },
];

export const VIDEO_HIGHLIGHTS: VideoHighlight[] = [
  {
    id: 'vid-critisap-seminar',
    title: 'CRITISAP Youth Seminar & Critical Reasoning Workshop Highlights',
    duration: '03:18',
    category: 'CRITISAP Showcase',
    date: 'November 2026',
    thumbnail: `${BASE}images/media/pic-1.jpeg`,
    summary:
      'Inside a live REO-LIBERIA student seminar where secondary scholars debate community solutions and practice structured analytical thinking.',
    facebookUrl: 'https://www.facebook.com/search/top?q=Revealers%20Educating%20Organization',
  },
  {
    id: 'vid-community-celebration',
    title: 'Facilitators & Scholars: Voices from Our Community Outreach',
    duration: '02:45',
    category: 'Community Impact',
    date: 'October 2026',
    thumbnail: `${BASE}images/media/pic-3.jpeg`,
    summary:
      'Meet the educators, mentors, and students powering REO-LIBERIA’s weekend mentorship and academic advancement programs.',
    facebookUrl: 'https://www.facebook.com/search/top?q=Revealers%20Educating%20Organization',
  },
  {
    id: 'vid-giveaway-drive',
    title: 'Giveaway Charity Program: Equipping Young Learners with Notebooks',
    duration: '02:12',
    category: 'Giveaway Charity',
    date: 'September 2026',
    thumbnail: `${BASE}images/media/pic-6.jpeg`,
    summary:
      'Highlights from our educational support drive delivering notebooks and encouragement to underprivileged primary students.',
    facebookUrl: 'https://www.facebook.com/search/top?q=Revealers%20Educating%20Organization',
  },
];
