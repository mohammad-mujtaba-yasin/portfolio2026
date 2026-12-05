export interface ProjectItem {
  id: string;
  index: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix: string;
  fullTitle: string;
  category: 'AI / ML & Vision' | 'Full-Stack Web' | 'Python Systems';
  date: string;
  context: string;
  summary: string;
  highlights: string[];
  contribution: string;
  technologies: string[];
  mockupChips: string[];
  githubUrl?: string;
  liveUrl?: string;
  postUrl?: string;
}

export interface CapabilityRow {
  index: string;
  title: string;
  bullets: string[];
  description: string;
  showProjectsCta?: boolean;
}

export interface ShelfCard {
  id: string;
  tag: string;
  date: string;
  title: string;
  issuer: string;
  focus: string;
  footerLeft: string;
  footerRight: string;
  verifyUrl?: string;
  isSummaryCard?: boolean;
}

export const PROFILE = {
  name: 'Mohammad Mujtaba Yasin',
  firstName: 'MOHAMMAD MUJTABA',
  lastName: 'YASIN',
  rolePrefix: 'AI/ML & Full-Stack',
  roleSuffix: 'Developer',
  location: 'Aurangabad, Maharashtra, India',
  email: 'mmujtabayasin@gmail.com',
  phone: '+91 72495 54613',
  phoneHref: 'tel:+917249554613',
  linkedinUrl: 'https://www.linkedin.com/in/mohammad-mujtaba-yasin-sh1947',
  githubUrl: 'https://github.com/mohammad-mujtaba-yasin',
  portraitSrc: '/images/profile-portrait.jpg',
  portraitAlt: 'Portrait of Mohammad Mujtaba Yasin',
} as const;

export const STACK_MARQUEE_ROWS: { duration: string; reverse?: boolean; items: string[] }[] = [
  {
    duration: '54s',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Canvas 2D',
      'Responsive UI',
    ],
  },
  {
    duration: '46s',
    reverse: true,
    items: [
      'Python',
      'C',
      'C++',
      'Firebase Auth',
      'Cloud Firestore',
      'Firebase Hosting',
      'JWT (jose)',
      'bcryptjs',
      'Zod',
      'SQL (Basics)',
    ],
  },
  {
    duration: '60s',
    items: [
      'Retrieval-Augmented Generation',
      'Vector Search',
      'MediaPipe Tasks Vision',
      'Computer Vision',
      'Multimodal Vision AI',
      'Machine Learning',
      'Data Science',
    ],
  },
  {
    duration: '50s',
    reverse: true,
    items: [
      'Pandas',
      'Streamlit',
      'OpenPyXL',
      'Object-Oriented Programming',
      'Data Structures',
      'Git',
      'GitHub',
      'Cisco Packet Tracer',
    ],
  },
];

export const CAPABILITY_ROWS: CapabilityRow[] = [
  {
    index: '01',
    title: 'AI, RAG & DOCUMENT INTELLIGENCE',
    bullets: [
      'Retrieval-Augmented Generation (RAG)',
      'Custom Vector Search & Chunking',
      'PDF & DOCX Ingestion (pdf-parse, mammoth)',
      'Multimodal Vision AI Extraction',
      'Context-Grounded Citations',
    ],
    description:
      'I build practical AI pipelines that ground responses in real documents—from custom RAG search engines to Vision AI digitization of legacy 1989 BoQ scans for embodied carbon analysis.',
    showProjectsCta: true,
  },
  {
    index: '02',
    title: 'COMPUTER VISION & INTERACTIVE CANVAS',
    bullets: [
      'MediaPipe Pose & Hand Tracking',
      'HTML5 Canvas 2D Real-Time Rendering',
      'Two-Hand Region Visual Filtering',
      'Face Expression HUD & Snapshots',
      '100% Local Browser Video Processing',
    ],
    description:
      'Interactive browser-native vision apps like PosePlay in FitGame Pro and GestureFX Live—running pose detection and gesture filters locally with zero server video upload.',
  },
  {
    index: '03',
    title: 'FULL-STACK WEB DEVELOPMENT',
    bullets: [
      'React.js & Next.js (App Router)',
      'TypeScript & Tailwind CSS',
      'Firebase Auth, Firestore & Hosting',
      'JWT Sessions, bcryptjs & Zod',
      'Protected Routes & Admin Dashboards',
    ],
    description:
      'End-to-end web applications combining typed React/Next.js interfaces with authentication, security rules, validation schemas, and structured databases.',
  },
  {
    index: '04',
    title: 'PYTHON SYSTEMS & DATA WORKFLOWS',
    bullets: [
      'Object-Oriented Python Architecture',
      'Streamlit Interactive Dashboards',
      'Pandas & OpenPyXL Reporting',
      'CRUD Workflows & Input Validation',
      'Automated Testing & Error Handling',
    ],
    description:
      'Reliable Python software ranging from an OOP Hospital Management System to offline automated carbon-calculation pipelines exporting Excel and JSON reports.',
  },
  {
    index: '05',
    title: "EDUCATION — B.TECH CSE @ MGM'S JNEC",
    bullets: [
      "M.G.M's Jawaharlal Nehru College of Engineering",
      'Bachelor of Technology in Computer Science (2024–Present)',
      'Data Structures & OOP Foundations',
      'Networking Fundamentals (Cisco Packet Tracer)',
      'Aurangabad, Maharashtra, India',
    ],
    description:
      "Pursuing my B.Tech in Computer Science and Engineering at MGM's JNEC, combining core CS coursework with hands-on software, AI/ML, and web engineering projects.",
  },
  {
    index: '06',
    title: 'CAMPUS LEADERSHIP & COMMUNITY',
    bullets: [
      'Student Coordinator — Student Progression Cell (2025–26)',
      'Industry-Academia & Placement Initiatives',
      'Google Developer Student Clubs (GDSC) Participant',
      'Drone Technology Innovation Pitch Speaker (Aug 2024)',
      'Open to AI/ML & Full-Stack Internships',
    ],
    description:
      "Appointed Student Coordinator for the Student Progression Cell at JNEC (2025–26), after pitching drone technology innovation with peers at GDSC JNEC Aurangabad.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'amp-gen-material-passport',
    index: '01',
    titlePrefix: 'AMP-GEN',
    titleAccent: 'material',
    titleSuffix: 'PASSPORT AI',
    fullTitle: 'AMP-GEN Material Passport — AI for Sustainable Infrastructure',
    category: 'AI / ML & Vision',
    date: 'Aug 2026',
    context: 'Built for AMP-GEN AI/ML Project at IIT Roorkee (supported by Google Centre for Climate Technology)',
    summary:
      'Digitizes legacy, hand-annotated 1989 Bill of Quantities (BoQ) scan documents into structured Material Passports and calculates building-level Embodied Carbon (A1–A3 kgCO2e).',
    highlights: [
      'Extracted 64/64 items and sub-items using Multimodal Vision AI to handle handwritten numbers and dot-matrix text.',
      'Mapped ICE v3 carbon factors to compute environmental impact across concrete, steel, brickwork, and timber.',
      'Built an interactive Streamlit dashboard with search, KPI metrics, and direct Excel & JSON export.',
      'Complete offline pipeline runs in under 5 seconds with a 100% passing automated test suite.',
    ],
    contribution:
      'Vision AI extraction pipeline, ICE v3 carbon calculation engine, automated test suite, and Streamlit dashboard.',
    technologies: ['Python', 'Streamlit', 'Claude Vision', 'OpenPyXL', 'Pandas'],
    mockupChips: ['64/64 Items Extracted', 'ICE v3 Carbon', '<5s Offline', 'Excel + JSON'],
    githubUrl: 'https://lnkd.in/d8Fy5B6z',
    postUrl: 'https://www.linkedin.com/feed/update/urn%3Ali%3Ashare%3A7498980302048960512',
  },
  {
    id: 'free-rag-document-chat',
    index: '02',
    titlePrefix: 'FREE RAG',
    titleAccent: 'document',
    titleSuffix: 'CHAT PLATFORM',
    fullTitle: 'Free RAG Document Chat Platform',
    category: 'Full-Stack Web',
    date: 'Aug 2026',
    context: 'Full-Stack Retrieval-Augmented Generation Web App',
    summary:
      'Full-stack RAG web application enabling users to upload custom .pdf and .docx documents and ask real-time questions to receive context-grounded AI answers with source citations.',
    highlights: [
      'Custom vector search pipeline that parses, chunks, indexes, and retrieves exact context snippets to prevent AI hallucinations.',
      'Developed with Next.js App Router, TypeScript, and Tailwind CSS for a responsive full-stack interface.',
      'Implemented JWT (jose) session auth, bcryptjs password hashing, Zod validation, and an interactive admin dashboard.',
    ],
    contribution:
      'Document ingestion, custom vector search pipeline, Next.js full-stack routes, JWT auth, and admin panel.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'pdf-parse', 'mammoth', 'JWT', 'bcryptjs', 'Zod'],
    mockupChips: ['.PDF & .DOCX', 'Vector Search', 'JWT + Zod', 'Admin Panel'],
    githubUrl: 'https://github.com/mohammad-mujtaba-yasin/free-rag-document-chat',
  },
  {
    id: 'gesturefx-live',
    index: '03',
    titlePrefix: 'GESTURE',
    titleAccent: 'fx',
    titleSuffix: 'LIVE CAMERA',
    fullTitle: 'GestureFX Live',
    category: 'AI / ML & Vision',
    date: 'Jul 2026',
    context: 'Real-Time Browser Computer Vision Studio',
    summary:
      'Browser-based real-time camera effects application using MediaPipe, React, TypeScript, and Canvas 2D to recognize hand gestures and apply live visual filters locally.',
    highlights: [
      'Live camera preview with MediaPipe palm gesture recognition to switch filters hands-free.',
      'Supports two-hand frame region filtering, camera switching, snapshot capture, and face expression status HUD.',
      'Processes all video frames locally in the browser with Canvas 2D.',
    ],
    contribution:
      'MediaPipe Tasks Vision integration, two-hand region Canvas 2D compositing, and interactive UI.',
    technologies: ['React', 'TypeScript', 'Vite', 'MediaPipe Tasks Vision', 'Canvas 2D'],
    mockupChips: ['Palm Gestures', '2-Hand Region FX', 'Face HUD', 'Local Video'],
    githubUrl: 'https://lnkd.in/ddFs6Z-J',
    liveUrl: 'https://lnkd.in/dgfmFENc',
  },
  {
    id: 'fitgame-pro',
    index: '04',
    titlePrefix: 'FITGAME',
    titleAccent: 'pro',
    titleSuffix: 'POSEPLAY APP',
    fullTitle: 'FitGame Pro & PosePlay',
    category: 'Full-Stack Web',
    date: '2025 – 2026',
    context: 'Full-Stack Fitness Tracker & Pose-Tracking Game',
    summary:
      'Full-stack fitness web application featuring authentication, workout tracking, progress dashboards, fitness goals, admin reporting, and PosePlay—an interactive pose-detection exercise game.',
    highlights: [
      'Developed Firebase Auth, protected routes, profile management, workout logs, goal tracking, and admin reporting.',
      'Built PosePlay with MediaPipe pose detection, Canvas rendering, real-time scoring, combos, lives, pause/resume, and Demo Mode.',
      'Added privacy-focused local camera processing, Firestore security rules, tests, type checking, and linting.',
    ],
    contribution:
      'Full-stack React/TypeScript frontend, Firebase Auth & Firestore security rules, and PosePlay game loop.',
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase Auth', 'Firestore', 'Firebase Hosting', 'MediaPipe'],
    mockupChips: ['PosePlay Mode', 'Combos & Lives', 'Firestore Rules', 'Demo Mode'],
  },
  {
    id: 'hospital-management-system',
    index: '05',
    titlePrefix: 'HOSPITAL',
    titleAccent: 'care',
    titleSuffix: 'SYSTEM',
    fullTitle: 'Hospital Management System',
    category: 'Python Systems',
    date: '2025',
    context: 'Advanced Python Records & Workflow System',
    summary:
      'Built using advanced Python concepts to manage patient records, doctor details, appointments, billing/admin records, search, update, delete workflows, and structured validation.',
    highlights: [
      'Complete CRUD workflows for patients, doctors, appointments, and billing/admin records.',
      'Strong input validation, exception handling, and structured data management using OOP principles.',
    ],
    contribution:
      'Object-oriented Python architecture, CRUD workflow engine, validation rules, and error handling.',
    technologies: ['Python', 'OOP', 'CRUD Workflows', 'Data Validation', 'Error Handling'],
    mockupChips: ['Patient CRUD', 'Doctor & Billing', 'OOP Python', 'Validation'],
  },
];

export const SHELF_CARDS: ShelfCard[] = [
  {
    id: 'deloitte-cyber',
    tag: '01 · FORAGE',
    date: 'JUL 2025',
    title: 'Deloitte Australia — Cyber Job Simulation',
    issuer: 'Forage · ID d66HLFmA2mBpDJjWk',
    focus: 'Identified and analyzed cyber threats, investigated potential breaches, and communicated actionable risk mitigation to stakeholders.',
    footerLeft: 'CYBERSECURITY · SIMULATION',
    footerRight: 'VERIFIED PDF',
    verifyUrl:
      'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_ZSQyLb9dPw72rPh8u_1752399792408_completion_certificate.pdf',
  },
  {
    id: 'accenture-tech',
    tag: '02 · FORAGE',
    date: 'JUL 2025',
    title: 'Accenture UK — Intro to Technology Apprenticeship',
    issuer: 'Forage · ID Qc6ikXcSBKCJRZ9bj',
    focus: 'Hands-on virtual experience exploring real-world tech roles and transforming business processes through software technology.',
    footerLeft: 'TECH ROLES · PROCESS',
    footerRight: 'VERIFIED PDF',
    verifyUrl:
      'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ovyvuqqNRQKBjNxbj/EzKFRQ2oEA87PPjsL_ovyvuqqNRQKBjNxbj_ZSQyLb9dPw72rPh8u_1752660462032_completion_certificate.pdf',
  },
  {
    id: 'cisco-packet-tracer',
    tag: '03 · CISCO',
    date: 'JUL 2026',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    focus: 'Hands-on exposure to network simulation, topology design, device configuration, and troubleshooting.',
    footerLeft: 'NETWORKING · SIMULATION',
    footerRight: 'COMPLETED',
  },
  {
    id: 'google-genai-studio',
    tag: '04 · GOOGLE CLOUD',
    date: 'JUL 2025',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google Cloud · Simplilearn SkillUp',
    focus: 'Explored how generative AI models operate, real-world prompt workflows, and applications on Google AI Studio.',
    footerLeft: 'GEN AI · AI STUDIO',
    footerRight: 'COMPLETED',
  },
  {
    id: 'spc-coordinator',
    tag: '05 · LEADERSHIP',
    date: '2025 – 2026',
    title: 'Student Coordinator — Student Progression Cell',
    issuer: "MGM's JNEC, Aurangabad",
    focus: 'Appointed Jul 2025 to support student development, placement readiness, and industry-academia collaboration.',
    footerLeft: 'JNEC · CAMPUS ROLE',
    footerRight: 'ACTIVE',
  },
  {
    id: 'btech-education',
    tag: '06 · EDUCATION',
    date: '2024 – PRESENT',
    title: 'B.Tech in Computer Science & Engineering',
    issuer: "M.G.M's Jawaharlal Nehru College of Engineering",
    focus: 'Undergraduate CSE track in Aurangabad, Maharashtra—paired with GDSC Drone Technology Pitch (Aug 2024) and ongoing AI/ML projects.',
    footerLeft: 'B.TECH CSE · ONGOING',
    footerRight: 'JNEC',
    isSummaryCard: true,
  },
];
