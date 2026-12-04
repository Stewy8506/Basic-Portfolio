export type ProjectCategory = 'All' | 'Systems' | 'Full-Stack & AI' | 'Embedded & Mobile';

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  stack: string[];
  summary: string;
  metric: string;
  highlights: string[];
}

export interface ExperienceTrack {
  badge: string;
  title: string;
  summary: string;
  points: string[];
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  event: string;
  organizer: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export const PROFILE = {
  name: 'Anuvab Das',
  role: 'Full-Stack Software & Embedded Systems Engineer',
  location: 'Kolkata, India',
  status: 'B.Tech ECE ’28',
  bio: 'Third-year ECE student building end-to-end systems—from native Rust developer tooling and multi-agent AI platforms to production shop-floor software at Volvo Eicher and multi-MCU firmware.',
  email: 'dasanuvab38@gmail.com',
  phone: '+91 6289434459',
  links: [
    { label: 'anvv.tech', href: 'https://anvv.tech' },
    { label: 'GitHub', href: 'https://github.com/Stewy8506' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/anv-dev' },
  ],
};

export const EXPERIENCE = {
  company: 'Volvo Eicher Commercial Vehicles',
  role: 'Software Engineering Intern',
  location: 'Pithampur Plant, Indore',
  period: 'Summer 2026',
  facility: 'Heavy Duty Truck Cab Facility',
  tracks: [
    {
      badge: 'Web + Mobile',
      title: 'Production Tracking System',
      summary: 'Dual-platform shop-floor portal and executive analytics app synced in real time.',
      points: [
        'Next.js 16 / React 19 shop-floor portal matching existing spreadsheet workflows',
        'Flutter analytics dashboard sharing one Supabase/PostgreSQL backend with RLS',
        'Automated ExcelJS & PPTX shift report generation',
      ],
      stack: ['Next.js 16', 'React 19', 'Flutter', 'Supabase', 'PostgreSQL RLS'],
    },
    {
      badge: 'Security & RPC',
      title: 'Technician Certification Platform',
      summary: 'Role-based skills-matrix replacing manual paper assessments on the plant floor.',
      points: [
        'Tamper-proof grading & promotion logic via PostgreSQL SECURITY DEFINER RPCs',
        'Relational schema design and strict Row-Level Security policy authorship',
        'Live assessment tracking across React 19 & TypeScript',
      ],
      stack: ['React 19', 'TypeScript', 'Supabase', 'PostgreSQL RPC', 'Realtime'],
    },
  ] satisfies ExperienceTrack[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'reposcape',
    name: 'RepoScape',
    subtitle: 'Native Desktop Developer Tool',
    category: 'Systems',
    stack: ['Rust', 'Tauri v2', 'React 19', 'TypeScript', 'oxc-parser', 'Gemini AI'],
    metric: '1.85M lines in 4.22s',
    summary:
      'Local-first codebase analyzer rendering interactive 2D and 3D force-directed dependency graphs with blast-radius refactor simulation.',
    highlights: [
      'Non-blocking Rust AST parsing via oxc-parser (~1.85M lines in 4.22s on M4 MacBook Air) + tree-sitter for Python, Rust, Dart, C, and C++',
      'DFS blast-radius simulation highlighting downstream breaking risks and type adjustments',
      'OpenAI, Gemini, and local AI (Ollama, LM Studio) endpoints for semantic domain mapping, disk refactors, and file-scoped Q&A',
      'Dead code detection, circular dependency graphs, Git churn heatmaps, CVE/OSV scanning, and SQLite snapshot diffing',
    ],
  },
  {
    id: 'smart-helmet',
    name: 'Smart Helmet System',
    subtitle: 'Embedded Companion App & Firmware',
    category: 'Embedded & Mobile',
    stack: ['Flutter', 'ESP32-S3', 'FreeRTOS', 'STM32', 'BLE', 'DSP'],
    metric: '5-sensor fusion + ANC DSP',
    summary:
      'Connected rider safety system pairing multi-MCU crash detection and adaptive noise cancellation with a voice-controlled Flutter app.',
    highlights: [
      'Flutter companion app with AI voice assistant, Google Maps turn-by-turn navigation, STT/TTS, calling, and live BLE telemetry',
      'Adaptive Active Noise Cancellation pipeline with real-time DSP, dual-mic feedback, and A2DP audio',
      'Dual-protocol wireless stack (BLE + A2DP) on multi-MCU firmware (ESP32-S3/FreeRTOS, ATTINY85, STM32F401CCU6) with 5-sensor crash fusion',
    ],
  },
  {
    id: 'vantage-ai',
    name: 'Vantage AI',
    subtitle: 'Multi-Agent LinkedIn Content Platform',
    category: 'Full-Stack & AI',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'SSE Streaming', 'Playwright', 'Vitest'],
    metric: 'Peer-critique + RAG loop',
    summary:
      'Collaborative multi-agent copywriting workspace with bidirectional peer critique, engagement-driven RAG optimization, and focus-group simulation.',
    highlights: [
      'Three-agent copywriting panel, bidirectional peer-critique arena, and Master Synthesizer for recursive refinement',
      'Self-optimizing RAG loop capturing live views and likes to automate few-shot learning',
      'Failover trend-scraping, 4-persona AI focus-group A/B testing, and AES-256-GCM encrypted multi-provider LLM credentials',
    ],
  },
  {
    id: 'nexusaid',
    name: 'NexusAid',
    subtitle: 'Disaster Relief & Crowdfunding',
    category: 'Full-Stack & AI',
    stack: ['Next.js 16', 'Firebase', 'Solidity', 'Razorpay', 'Gemini AI'],
    metric: 'Fiat + Polygon transparency',
    summary:
      'Web3-integrated disaster relief platform combining Razorpay fiat donations with Polygon smart contracts and Gemini AI disaster intelligence.',
    highlights: [
      'Database-backed backend features across the live event feed, donation panels, and campaign management',
      'Combined fiat payment flows via Razorpay with verifiable Solidity smart contracts on Polygon',
      'Gemini AI disaster intelligence monitoring and automated event descriptions across Next.js API routes',
    ],
  },
  {
    id: 'momentum',
    name: 'Momentum',
    subtitle: 'Offline-First Social Productivity App',
    category: 'Embedded & Mobile',
    stack: ['React Native', 'Firebase', 'Zustand', 'Android Native Modules'],
    metric: '~10 active beta testers',
    summary:
      'Solo-shipped React Native habit scheduler and multiplayer focus app featuring a custom Java Android native module for Do Not Disturb control.',
    highlights: [
      'Rule-based habit recurrence engine and real-time multiplayer focus sessions in a custom neumorphic UI',
      'Custom Java Android native module (DND-controller) interfacing Android system APIs for automatic DND scheduling',
      'Firebase onSnapshot real-time sync with Zustand + AsyncStorage offline-first persistence',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Rust', 'C', 'C++', 'Python', 'Java', 'Dart', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frontend & Mobile',
    items: ['React 19', 'Next.js 16', 'React Native', 'Flutter', 'Vite', 'TailwindCSS', 'Zustand', 'Redux'],
  },
  {
    label: 'Backend & Cloud',
    items: ['Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Firebase', 'Firestore', 'MongoDB'],
  },
  {
    label: 'Desktop & Systems',
    items: ['Rust', 'Tauri v2', 'oxc-parser', 'tree-sitter', 'Rayon', 'portable-pty', 'Three.js'],
  },
  {
    label: 'Embedded & IoT',
    items: ['ESP32-S3', 'STM32F401CCU6', 'FreeRTOS', 'ESP-IDF', 'BLE', 'A2DP', 'DSP'],
  },
  {
    label: 'Tools & APIs',
    items: ['Git', 'GitHub', 'Docker', 'Gemini API', 'Agora RTC', 'Figma', 'Postman'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Finalist',
    event: 'Hacksagon 2026 Nationals',
    organizer: 'IEEE Nationals & IIITM Gwalior',
  },
  {
    title: 'Finalist',
    event: 'Zyro 2026',
    organizer: 'KGEC Robotics Society & IEEE KGEC',
  },
  {
    title: '2nd Runners-Up',
    event: 'Tekathon 2026',
    organizer: 'Techno International Batanagar & IIC',
  },
  {
    title: '2nd Runners-Up',
    event: 'ShowcaseX 2025',
    organizer: 'Google GDG On Campus RCCIIT',
  },
];

export const LEADERSHIP = {
  organization: 'IgniteX Club, RCCIIT',
  role: 'App Lead',
  period: '2026 – Present',
  history: [
    { role: 'IoT & Robotics Sub-Core Associate', period: '2025 – 2026' },
    { role: 'Student Member', period: '2024 – 2025' },
  ],
  summary:
    'Leading club app development initiatives; previously mentored 15+ junior students on building a race & obstacle-avoidance robot for Techtrix.',
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Electronics & Communication Engineering',
    institution: 'RCC Institute of Information Technology, MAKAUT University',
    period: '2024 – 2028',
    detail: 'Undergraduate · Third Year',
  },
  {
    degree: 'Class XII, CBSE',
    institution: 'Delhi Public School, Ruby Park, Kolkata',
    period: '2024',
  },
  {
    degree: 'Class X, CBSE',
    institution: 'South Point High School, Kolkata',
    period: '2022',
  },
];
