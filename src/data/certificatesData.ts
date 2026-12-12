export interface CertificateRecord {
  certificateId: string;
  recipientName: string;
  program: string;
  cohort: string;
  issueDate: string;
  distinction: string;
  county: string;
  status: 'Verified Active';
}

export const ISSUED_CERTIFICATES: CertificateRecord[] = [
  {
    certificateId: 'REO-CERT-2026-001',
    recipientName: 'Martha K. Kollie',
    program: 'Critical Thinking Students Advancement Program (CRITISAP)',
    cohort: '2026 Regional Showcase Cohort',
    issueDate: 'November 18, 2026',
    distinction: 'Honors Fellow — Top Regional Debater',
    county: 'Montserrado County',
    status: 'Verified Active',
  },
  {
    certificateId: 'REO-CERT-2026-002',
    recipientName: 'Prince T. Nagbe',
    program: 'Career Expertise Motivation & Professional Branding (CEMP / PIB)',
    cohort: '2026 Q3 Career Cohort',
    issueDate: 'October 14, 2026',
    distinction: 'Distinguished Completion',
    county: 'Montserrado County',
    status: 'Verified Active',
  },
  {
    certificateId: 'REO-CERT-2026-003',
    recipientName: 'Emmanuel D. Flomo',
    program: 'Constructivist Educator & Pedagogy Institute (CEI)',
    cohort: '2026 Margibi Educator Intensive',
    issueDate: 'September 28, 2026',
    distinction: 'Certified Constructivist Educator',
    county: 'Margibi County',
    status: 'Verified Active',
  },
  {
    certificateId: 'REO-CERT-2026-004',
    recipientName: 'Josephine T. Bility',
    program: 'WASSCE / WAEC Intensive Examination Tutorial Program',
    cohort: '2026 National Exam Prep Cohort',
    issueDate: 'May 12, 2026',
    distinction: 'Certificate of Academic Readiness',
    county: 'Bong County',
    status: 'Verified Active',
  },
];
