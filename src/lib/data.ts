export const siteConfig = {
  name: "Samriddhi",
  title: "Samriddhi Chowdhury | AI & Cybersecurity Engineer",
  description:
    "Engineer at the intersection of AI and cybersecurity who is building intelligent systems that detect, defend, and adapt — backed by full-stack development skills.",
  tagline: "AI & Cybersecurity",
  heroHeadline: "Building AI that\ndefends and detects.",
  heroSubtext:
    "Engineer focused on AI and cybersecurity — from adversarial ML defenses to intelligent threat detection — with full-stack chops to ship it end to end.",
  heroTypedLines: [
    "adversarial ml · threat detection · full-stack",
    "securing data pipelines end-to-end",
    "from data poisoning to production security",
    "ai safety · anomaly detection · ml ops",
  ],
  email: "sc2363@scarletmail.rutgers.edu",
  socials: {
    github: "https://github.com/samriddhi-chowdhury",
    linkedin: "https://linkedin.com/in/samriddhi-chowdhury",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
] as const;

export const aboutText = 'I’m a computer science student who likes living in the gray area where AI meets cybersecurity and things don’t always behave as expected. I enjoy poking at systems to see how they break, then figuring out how to make them harder to fool. Outside of that, I spend my time hiking, playing badminton, binge-watching K-dramas, and occasionally reminding myself I once knew how to play the piano. I like hobbies that mix focus with flow, whether it’s on a trail or at a keyboard. In true CS fashion, I trust the process, just not the assumptions.';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    title: "Poison Lens",
    description:
      "A data integrity and adversarial ML defense tool. Detects poisoned, manipulated, and out-of-distribution samples in ML training datasets using rule-based validation and semantic anomaly analysis, with a full-stack inspection UI for auditable remediation.",
    tech: ["FastAPI", "Next.js", "TypeScript", "Embeddings", "Tailwind"],
    github: "https://github.com/sammy-cxoxo/PoisonLens",
  },
  {
    title: "Wobbles : AI Engagement Bot",
    description:
      "An AI-driven bot built at JellyJelly using OpenAI's GPT APIs to automate context-aware user interactions. Engineered prompt pipelines and content safety guardrails to handle adversarial inputs at scale.",
    tech: ["OpenAI API", "Python", "Supabase", "TypeScript"],
  },
  {
    title: "SEO Keyword Optimizer",
    description:
      "An NLP-powered content analysis and optimization system leveraging BERT embeddings, XGBoost, and clustering to detect keyword gaps and rank anomalies, achieving a 30% boost in keyword relevance.",
    tech: ["Python", "NLP", "BERT", "XGBoost", "MySQL"],
  },
  {
    title: "Time Optimizer",
    description:
      "An intelligent task scheduling system using Transformers with custom attention mechanisms for dynamic prioritization, with real-time recalibration and a full-stack React + FastAPI interface.",
    tech: ["Python", "Next.js", "FastAPI", "TypeScript", "PostgreSQL"],
    github: "#",
  },
];

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  tech: string[];
}

export const experiences: Experience[] = [
  {
    role: "Software Developer Intern",
    company: "JellyJelly",
    location: "Manhattan, NY",
    period: "Jan 2025 — Aug 2025",
    description:
      "Engineered an AI comment bot with OpenAI GPT APIs, including content safety and adversarial input handling. Collaborated with the co-founder of Venmo on Apple Pay integration via Stripe and built Android features with Kotlin and Jetpack.",
    tech: ["OpenAI", "Swift", "Kotlin", "Stripe", "Supabase"],
  },
  {
    role: "Software Engineering Intern",
    company: "Fidelis Interactive",
    location: "Little Ferry, NJ",
    period: "Jul 2024 — Sept 2024",
    description:
      "Built an NLP-based content analysis tool to detect content quality anomalies and optimize web security posture. Redesigned a responsive homepage, improving load time by 30% and engagement by 15%.",
    tech: ["Python", "NLP", "JavaScript", "Google Analytics"],
  },
  {
    role: "SEO Intern",
    company: "Boosted Labs",
    location: "Fort Worth, TX",
    period: "May 2024 — Aug 2024",
    description:
      "Built an AI keyword optimization system leveraging BERT, XGBoost, and clustering for anomaly detection in search rankings. Engineered a plugin converting user input into functional webpages, driving a 15% revenue increase.",
    tech: ["Python", "BERT", "XGBoost", "PHP", "MySQL"],
  },
];

export const education = {
  school: "Rutgers University",
  location: "New Brunswick, NJ",
  degree: "Bachelor of Science in Computer Science",
  gpa: "3.83",
  period: "Aug 2022 — Dec 2026",
  focus: "AI & Cybersecurity",
} as const;

export const skills = {
  "ai / ml": ["PyTorch", "OpenAI API", "NLP", "BERT", "XGBoost", "Embeddings"],
  "security": ["Adversarial ML", "Data Poisoning Detection", "Anomaly Detection"],
  "full-stack": ["React", "Next.js", "FastAPI", "Node.js", "PostgreSQL", "Docker"],
  "languages": ["Python", "TypeScript", "Java", "C/C++", "SQL", "Swift"],
} as const;
