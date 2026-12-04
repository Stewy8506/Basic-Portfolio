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
  title: string;
  summary: string;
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
}

export const PROFILE = {
  name: 'Anuvab Das',
  role: 'Full-Stack Software & Embedded Systems Engineer',
  location: 'Kolkata, India',
  status: 'B.Tech ECE, Class of 2028',
  bio: 'Third-year Electronics & Communication Engineering student shipping end-to-end systems: from native Rust developer tooling and multi-agent AI platforms to production shop-floor software at Volvo Eicher and multi-MCU firmware.',
  email: 'dasanuvab38@gmail.com',
  phone: '+91 6289434459',
  links: [
    { label: 'anvv.tech', href: 'https://anvv.tech' },
    { label: 'GitHub', href: 'https://github.com/Stewy8506' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/anv-dev' },
  ],
};

export const EXPERIENCE = {
  company: 'Volvo Eicher Commercial Vehicles Ltd',
  role: 'Software Engineering Intern',
  location: 'Pithampur Plant, Indore',
  period: 'Summer 2026',
  facility: 'Heavy Duty Truck Cab Facility',
  deliverables: [
    'Relational Schema Design',
    'Row-Level Security Policies',
    'Supabase Realtime Sync',
    'ExcelJS & PPTX Reports',
    'Web + Flutter Frontends',
  ],
  tracks: [
    {
      title: 'Shop-Floor Production Tracking System',
      summary:
        'Built a dual-platform production tracking system for the Heavy Duty Truck Cab Facility: a Next.js 16 / React 19 shop-floor data entry portal matching existing spreadsheet workflows, paired with a Flutter management analytics dashboard sharing a single Supabase/PostgreSQL backend with Row-Level Security and Realtime sync.',
      stack: ['Next.js 16', 'React 19', 'Flutter', 'Supabase', 'PostgreSQL RLS', 'ExcelJS / PPTX'],
    },
    {
      title: 'Technician Certification & Skills-Matrix Platform',
      summary:
        'Designed and built a role-based technician certification platform replacing a manual, paper-based assessment workflow, using server-side PostgreSQL RPCs (SECURITY DEFINER) to make grading and promotion decisions tamper-proof.',
      stack: ['React 19', 'TypeScript', 'Supabase', 'PostgreSQL RPC', 'Realtime Sync'],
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
      'Non-blocking Rust AST parsing via oxc-parser (~1,850,000 lines in 4.22s on an Apple M4 MacBook Air, 24GB RAM) plus tree-sitter support for Python, Rust, Dart, C, and C++.',
      'DFS-based blast-radius simulation: select any node to preview downstream breaking risk and required type adjustments.',
      'OpenAI, Google Gemini, and local AI (Ollama, LM Studio) endpoints for semantic domain mapping, disk-writing refactors, and file-scoped Q&A.',
      'Dead code detection, circular dependency highlighting, Git churn heatmaps, CVE/OSV vulnerability scanning, and SQLite snapshot diffing.',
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
      'Connected rider safety system pairing multi-MCU crash detection and adaptive active noise cancellation with a voice-controlled Flutter app.',
    highlights: [
      'Companion Flutter app with an AI voice assistant, Google Maps turn-by-turn navigation, STT/TTS, contact calling, and real-time BLE telemetry.',
      'Adaptive Active Noise Cancellation software pipeline with real-time DSP processing, dual-microphone feedback, and A2DP audio integration.',
      'Synchronized dual-protocol wireless stack (BLE + A2DP) and multi-MCU firmware (ESP32-S3/FreeRTOS, ATTINY85, STM32F401CCU6) with 5-sensor crash fusion.',
    ],
  },
  {
    id: 'vantage-ai',
    name: 'Vantage AI',
    subtitle: 'Multi-Agent LinkedIn Content Platform',
    category: 'Full-Stack & AI',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'SSE Streaming', 'Playwright', 'Vitest'],
    metric: 'Peer-critique + live RAG loop',
    summary:
      'Collaborative multi-agent copywriting workspace with bidirectional peer critique, engagement-driven RAG optimization, and focus-group simulation.',
    highlights: [
      'Three-agent copywriting panel, bidirectional peer-critique arena, and a Master Synthesizer for recursive draft refinement.',
      'Self-optimizing RAG loop capturing live views and likes to automate few-shot learning for future generation cycles.',
      'Multi-source failover trend-scraping, four-persona AI focus-group A/B simulation, and AES-256-GCM encrypted multi-provider LLM credentials.',
    ],
  },
  {
    id: 'nexusaid',
    name: 'NexusAid',
    subtitle: 'Disaster Relief & Crowdfunding (Team Project)',
    category: 'Full-Stack & AI',
    stack: ['Next.js 16', 'Firebase', 'Solidity', 'Razorpay', 'Gemini AI'],
    metric: 'Fiat + Polygon smart contracts',
    summary:
      'Web3-integrated disaster relief platform combining Razorpay fiat donations with on-chain Polygon transparency and Gemini AI disaster intelligence.',
    highlights: [
      'Built database-backed backend features across the live event feed, donation panels, and campaign management.',
      'Combined fiat payment flows via Razorpay with verifiable Solidity smart contracts on Polygon.',
      'Integrated Gemini AI for disaster intelligence monitoring and automated event description generation across Next.js API routes.',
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
      'Solo-shipped React Native habit scheduler and multiplayer social focus app featuring a custom Java Android native module for Do Not Disturb control.',
    highlights: [
      'Rule-based habit recurrence engine and real-time multiplayer social focus sessions wrapped in a custom neumorphic design system.',
      'Custom Java Android native module (DND-controller) interfacing Android system APIs for automatic Do Not Disturb scheduling.',
      'Real-time Firebase onSnapshot sync across friends, messages, focus groups, and notifications with Zustand and AsyncStorage offline-first persistence.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Rust', 'C', 'C++', 'Python', 'Java', 'Dart', 'HTML5', 'CSS3'],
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
    items: ['Rust', 'Tauri v2', 'oxc-parser', 'tree-sitter', 'Rayon', 'portable-pty', 'WebGL / Three.js'],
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
  history: 'IoT & Robotics Sub-Core Associate (2025 – 2026) · Student Member (2024 – 2025)',
  summary:
    'Leading app development initiatives at IgniteX Club after serving as IoT & Robotics Sub-Core Associate, where I mentored 15+ junior students on building a race and obstacle-avoidance robot for Techtrix.',
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech, Electronics & Communication Engineering',
    institution: 'RCC Institute of Information Technology, MAKAUT',
    period: '2024–2028',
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
