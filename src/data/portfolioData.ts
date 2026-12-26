export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface SkillCategory {
  category:
    | 'Languages'
    | 'Frontend'
    | 'Backend'
    | 'Database & Auth'
    | 'IoT'
    | 'Tools';
  items: string[];
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'IoT' | 'Frontend';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  tech: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  featuredLabel?: string;
  isFlagship?: boolean;
}

export interface LeadershipCertItem {
  id: string;
  title: string;
  category: 'Leadership' | 'Certification' | 'Competition';
}

export interface VerifiedCertificate {
  title: string;
  issuer: string;
  date: string;
  summary: string;
  credentialId: string;
  supervisor: string;
  pdfFilename: string;
  verifyUrl: string;
}

export const INTERNSHIP_CERTIFICATE: VerifiedCertificate = {
  title: 'Industry Internship Program',
  issuer: 'Campus365 (Campus365 Academy)',
  date: 'December 26, 2026',
  summary:
    'Completed 8 courses and 32 modules covering Professional Foundations, AI & Digital Intelligence, Innovation & Project Execution, and Applied Industry Experience/Capstone.',
  credentialId: 'PROF-MY42PIYD',
  supervisor: 'KM Abir Mahmud',
  pdfFilename: 'Campus365-Certificate-MD.-Shahriar-Shakib-PROF-MY42PIYD.pdf',
  verifyUrl: 'https://campus365.app/verify/PROF-MY42PIYD',
};

export const PROFILE = {
  name: 'Md. Shahriar Shakib',
  title: 'Information Technology Undergraduate & Full-Stack Developer',
  location: 'Sector-10, Uttara, Dhaka, Bangladesh',
  tagline: 'Building scalable full-stack web apps, REST APIs, and IoT-powered solutions.',
  email: 'shahriarshakib991@gmail.com',
  phone: '+880 1518-745249',
  github: 'https://github.com/Shahsamsu1668',
  linkedin: 'https://linkedin.com/in/shahriar-shakib-439562280',
  roles: [
    'Full-Stack Web Developer',
    'IT Undergraduate @ JU',
    'IoT & Systems Builder',
  ],
};

export const ABOUT = {
  objective:
    'Motivated Information Technology undergraduate at Jahangirnagar University with practical experience in full-stack web development, REST APIs, and MongoDB/MySQL databases. Seeking a Software Engineering internship or entry-level Software Engineer role to build reliable, scalable, user-focused applications.',
  strengths: [
    'Full Stack Development',
    'REST API Development',
    'IoT Integration',
    'Problem Solving',
    'Team Collaboration',
    'UI/UX Design',
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'ju-bsc',
    degree: 'B.Sc. in Information Technology',
    institution: 'Jahangirnagar University',
    period: '2023–2027',
    details:
      'Undergraduate studies focusing on software engineering, databases, web technologies, and IoT systems.',
  },
  {
    id: 'baf-hsc',
    degree: 'HSC (Science)',
    institution: 'BAF Shaheen College Kurmitola',
    period: '2021',
    details: 'GPA: 5.00',
  },
  {
    id: 'meh-ssc',
    degree: 'SSC (Science)',
    institution: 'MEH Arif College',
    period: '2019',
    details: 'GPA: 5.00',
  },
];

export const SKILLS: SkillCategory[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++'],
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'Tailwind CSS', 'React.js'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Brevo Email API'],
  },
  {
    category: 'Database & Auth',
    items: [
      'Neon Serverless PostgreSQL',
      'MongoDB',
      'MySQL',
      'Firebase Google Sign-In',
    ],
  },
  {
    category: 'IoT',
    items: ['ESP32', 'PZEM-004T', 'ACS712'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Render.com', 'Vercel'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'amar-haat',
    title: 'Amar Haat',
    subtitle: '4-Tier Digital Agricultural Supply Chain Platform',
    description:
      'A live bilingual (Bangla/English) marketplace connecting farmers, wholesalers, retailers, and consumers across all 64 districts of Bangladesh with official DAM live market prices, multi-role OTP/Google auth, and direct chat/voice directory.',
    categories: ['Full-Stack'],
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Neon PostgreSQL',
      'Firebase Auth',
      'Brevo API',
      'Render',
    ],
    highlights: [
      '4-tier marketplace connecting farmers, wholesalers, retailers, and consumers across all 64 districts of Bangladesh',
      'Bilingual (Bangla/English) interface with official DAM live market prices',
      'Multi-role authentication using OTP email verification (Brevo API) & Firebase Google Sign-In',
      'Direct chat and voice directory for real-time buyer-seller communication',
    ],
    liveUrl: 'https://nativebazar.onrender.com/',
    githubUrl: 'https://github.com/Shahsamsu1668/amar-haat',
    featuredLabel: 'Flagship · Live',
    isFlagship: true,
  },
  {
    id: 'nextrack',
    title: 'NexTrack',
    subtitle: 'IoT-Based Energy Analytics & Cost Prediction Platform',
    description:
      'Built a MERN + ESP32 platform for real-time electricity monitoring with AI-assisted anomaly detection, Bangladesh tariff calculation, carbon footprint estimation, bilingual dashboard, and online bill payment.',
    categories: ['Full-Stack', 'IoT'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'ESP32', 'PZEM-004T'],
    highlights: [
      'Real-time electricity monitoring via ESP32 & PZEM-004T sensors',
      'AI-assisted anomaly detection and cost prediction',
      'Bangladesh tariff calculation & carbon footprint estimation',
      'Bilingual dashboard with online bill payment workflow',
    ],
    githubUrl: 'https://github.com/Shahsamsu1668',
  },
  {
    id: 'skill-currency',
    title: 'Skill Currency',
    subtitle: 'Collaborative Learning Marketplace',
    description:
      'Designed and implemented a responsive frontend for peer-to-peer skill sharing.',
    categories: ['Frontend'],
    tech: ['React', 'HTML', 'CSS'],
    highlights: [
      'Responsive UI crafted for peer-to-peer skill exchange',
      'Clean component architecture in React',
      'Accessible layout across desktop and mobile viewports',
    ],
    githubUrl: 'https://github.com/Shahsamsu1668',
  },
  {
    id: 'marknest',
    title: 'MarkNest',
    subtitle: 'Result Management & Visualization Platform',
    description:
      'Built an intuitive UI for managing and visualizing academic results.',
    categories: ['Frontend'],
    tech: ['React', 'JavaScript'],
    highlights: [
      'Intuitive academic result management workflow',
      'Clear visual breakdown of grades and performance metrics',
      'Interactive React components for quick filtering and inspection',
    ],
    githubUrl: 'https://github.com/Shahsamsu1668',
  },
  {
    id: 'chat-box',
    title: 'Chat Box',
    subtitle: 'Real-time Messaging Project',
    description:
      'Real-time messaging project (featured GitHub highlight).',
    categories: ['Full-Stack'],
    tech: ['React', 'Node.js', 'JavaScript'],
    highlights: [
      'Featured GitHub highlight for real-time messaging',
      'Clean message thread UI and responsive interaction',
    ],
    githubUrl: 'https://github.com/Shahsamsu1668',
    featuredLabel: 'GitHub Highlight',
  },
];

export const LEADERSHIP_AND_CERTS: LeadershipCertItem[] = [
  {
    id: 'ieee-treasurer',
    title:
      'Treasurer, IEEE Computer Society Student Branch, Jahangirnagar University',
    category: 'Leadership',
  },
  {
    id: 'hackerrank-python',
    title: 'HackerRank Python (Basic)',
    category: 'Certification',
  },
  {
    id: 'hackerrank-sql',
    title: 'HackerRank SQL (Basic)',
    category: 'Certification',
  },
  {
    id: 'bdsec-ctf',
    title: 'BDSec CTF Participant',
    category: 'Competition',
  },
  {
    id: 'ww-ctf',
    title: 'World Wide CTF Participant',
    category: 'Competition',
  },
];
