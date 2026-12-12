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
  title: string;
  category: 'CRITISAP' | 'WASSCE/WAEC' | 'M&E Brief' | 'Career & Branding';
  format: string;
  pages: string;
  summary: string;
  highlights: string[];
  filename: string;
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
    programs: ['CRITISAP', 'WASSCE/WAEC Tutorials', 'DRLL', 'CEMP'],
    highlight: 'Headquarters hub hosting weekend CRITISAP debate clinics, WASSCE prep, and our youth research lab.',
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
    programs: ['CRITISAP', 'CEI', 'M&E'],
    highlight: 'Kakata secondary school corridor participating in inter-school critical thinking championships.',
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
    programs: ['CRITISAP', 'YCLA', 'CRGI', 'M&E'],
    highlight: 'Active school governance dialogues, PTA scorecards, and youth civic fellowship projects.',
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
    programs: ['CRITISAP', 'CEI', 'CRGI'],
    highlight: 'Constructivist teacher coaching circles and coastal community learning outreach.',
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
    programs: ['CRITISAP', 'CRGI', 'M&E'],
    highlight: 'Rural school accountability charters and northern corridor student mentorship camps.',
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
    programs: ['YCLA', 'M&E'],
    highlight: 'Youth civic leadership workshops and baseline educational quality assessments.',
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
    programs: ['CRGI', 'Giveaway Charity'],
    highlight: 'Educational supply drives and rural PTA strengthening workshops.',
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
    programId: 'critisap',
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
    programId: 'youth-civic-leadership',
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
    programId: 'community-resilience-governance',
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
    id: 'critisap-logic-handbook',
    title: 'CRITISAP Student Critical Thinking & Argumentation Guide',
    category: 'CRITISAP',
    format: 'Study Pack (.txt)',
    pages: '4 Core Modules',
    summary:
      'Practical guide to identifying logical fallacies, structuring evidence-backed arguments, and preparing for inter-school debates.',
    highlights: [
      'Claim → Evidence → Reasoning (CER) framework',
      '10 common logical fallacies with Liberian civic examples',
      'Debate rebuttal checklist and rubric',
    ],
    filename: 'REO-LIBERIA-CRITISAP-Critical-Thinking-Guide.txt',
  },
  {
    id: 'wassce-exam-strategy',
    title: 'WASSCE / WAEC High-Score Revision & Time Management Pack',
    category: 'WASSCE/WAEC',
    format: 'Study Pack (.txt)',
    pages: 'Exam Strategy Sheet',
    summary:
      'Structured weekly revision timetable, essay outlining templates, and past-question diagnostic checklist for WAEC candidates.',
    highlights: [
      '4-week subject rotation study schedule',
      'English comprehension & essay scoring rubric tips',
      'Core math problem-solving verification steps',
    ],
    filename: 'REO-LIBERIA-WASSCE-WAEC-Revision-Pack.txt',
  },
  {
    id: 'me-dqa-toolkit',
    title: '2026 M&E Field Data Quality Assessment (DQA) Checklist',
    category: 'M&E Brief',
    format: 'Toolkit (.txt)',
    pages: 'Field Protocol',
    summary:
      'REO-LIBERIA’s concise field verification checklist for school surveys, ODK/KoboToolbox audits, and participatory PTA scorecards.',
    highlights: [
      '5 pillars of Data Quality (Validity, Reliability, Precision, Integrity, Timeliness)',
      '48-hour school feedback huddle agenda',
      'Ethical youth interviewing guidelines',
    ],
    filename: 'REO-LIBERIA-ME-DQA-Field-Checklist.txt',
  },
  {
    id: 'pib-branding-guide',
    title: 'Professional Image & Personal Branding (PIB) Starter Workbook',
    category: 'Career & Branding',
    format: 'Workbook (.txt)',
    pages: 'Career Toolkit',
    summary:
      'Actionable exercises from our MPP/PIB online platform to help young professionals craft resumes, bios, and ethical digital identities.',
    highlights: [
      '60-second personal value pitch formula',
      'LinkedIn & email professionalism checklist',
      'Interview preparation & mentorship outreach script',
    ],
    filename: 'REO-LIBERIA-Professional-Branding-Workbook.txt',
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
