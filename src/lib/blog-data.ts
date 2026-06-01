export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "lead"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateISO: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  content: ContentBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "building-poison-lens",
    title: "Building Poison Lens",
    category: "AI Security",
    date: "January 15, 2026",
    dateISO: "2026-01-15",
    readTime: "5 min read",
    tags: ["AI", "Cybersecurity", "Data Poisoning", "FastAPI", "Next.js"],
    excerpt:
      "How I built a data validation tool to detect poisoned and manipulated samples in ML training datasets.",
    content: [
      {
        type: "lead",
        text: "Data poisoning is one of the most underrated threats in machine learning. An attacker slips bad samples into your training data, and your model learns the wrong thing. I built Poison Lens to catch these attacks before they reach the model.",
      },
      {
        type: "heading",
        text: "The Problem",
      },
      {
        type: "paragraph",
        text: "Most ML teams focus on model architecture and hyperparameter tuning. Data quality gets less attention, even though garbage in means garbage out. A poisoned dataset can introduce backdoors, degrade accuracy, or bias outputs in ways that are hard to trace back to the data.",
      },
      {
        type: "paragraph",
        text: "I wanted to build a tool that sits between raw data collection and model training. Something that could flag suspicious samples before they cause damage.",
      },
      {
        type: "heading",
        text: "The Approach",
      },
      {
        type: "paragraph",
        text: "Poison Lens uses a two-layer detection pipeline. The first layer runs deterministic rule-based checks: schema validation, format consistency, label distribution analysis, and duplicate detection. These catch the obvious stuff fast.",
      },
      {
        type: "paragraph",
        text: "The second layer is semantic. I compute embeddings for each sample and look for outliers, which are samples that are statistically far from their labeled cluster. A data point labeled 'cat' that sits in embedding space near 'malware documentation' is suspicious. This catches the subtle poisoning attempts that rule-based checks miss.",
      },
      {
        type: "heading",
        text: "The Stack",
      },
      {
        type: "paragraph",
        text: "The backend is FastAPI running the validation pipeline. The frontend is Next.js with TypeScript and Tailwind, giving users an interactive inspection UI where they can review flagged samples, approve or reject them, and export a clean JSONL dataset. Every decision is logged for auditability.",
      },
      {
        type: "heading",
        text: "What I Learned",
      },
      {
        type: "paragraph",
        text: "The hardest part wasn't the detection. Instead, it was reducing false positives. Legitimate edge cases look a lot like poisoned data. I had to tune thresholds carefully and give users enough context to make the final call. AI security tooling needs to be transparent, not just accurate.",
      },
    ],
  },
  {
    slug: "building-wobbles-ai-bot",
    title: "Hi, Wobbles!",
    category: "AI Development",
    date: "July 30, 2025",
    dateISO: "2025-07-30",
    readTime: "4 min read",
    tags: ["AI", "OpenAI", "GPT", "Internship"],
    excerpt:
      "How I built an AI-powered comment bot at JellyJelly using OpenAI's GPT APIs, with prompt engineering and content safety guardrails.",
    content: [
      {
        type: "lead",
        text: "During my internship at JellyJelly, I built an AI-powered comment bot called \"Wobbles.\" The idea was to automate engagement on the platform while keeping comments natural, relevant, and in line with the app's tone.",
      },
      {
        type: "heading",
        text: "The Problem",
      },
      {
        type: "paragraph",
        text: "JellyJelly is a split-screen video app where shared moments drive interaction. Engagement matters, but having people respond to every post does not scale. The team wanted a bot that could add value to conversations instead of leaving generic comments that users would ignore.",
      },
      {
        type: "paragraph",
        text: "The hardest part was making the bot feel human. It needed to understand what was happening in a video and respond in a way that fit the moment, without sounding scripted or out of place.",
      },
      {
        type: "heading",
        text: "How I Built It",
      },
      {
        type: "paragraph",
        text: "I built Wobbles on top of OpenAI's GPT APIs. Early versions passed video descriptions and captions directly to the model, but the results were inconsistent. Some replies were too formal, others missed the point entirely.",
      },
      {
        type: "paragraph",
        text: "Most of the improvement came from prompt design. I tuned the system prompt to match JellyJelly's casual style and added context from past posts and community behavior. This made the responses feel far more natural and on-brand.",
      },
      {
        type: "paragraph",
        text: "To avoid spamming users or hitting rate limits, I added a queue that randomized response timing and prioritized posts from newer users. This kept engagement feeling organic instead of automated.",
      },
      {
        type: "heading",
        text: "What I Learned",
      },
      {
        type: "paragraph",
        text: "Using LLMs in production forces you to think beyond prompts. Costs, latency, and failure modes all matter. You have to plan for timeouts, bad responses, and situations where the model should not say anything at all.",
      },
      {
        type: "paragraph",
        text: "I added filtering and fallback logic so Wobbles would skip posts if a response looked risky. This project reinforced that AI features need guardrails, and that good engineering is what makes powerful models usable in real products.",
      },
    ],
  },
  {
    slug: "integrating-apple-pay-stripe",
    title: "Integrating Apple Pay with Stripe",
    category: "Mobile Dev",
    date: "February 28, 2025",
    dateISO: "2025-02-28",
    readTime: "4 min read",
    tags: ["iOS", "Swift", "Stripe", "Payments"],
    excerpt:
      "My experience integrating Apple Pay via Stripe at JellyJelly, working with Swift and Supabase alongside the co-founder of Venmo.",
    content: [
      {
        type: "lead",
        text: "One of my first tasks at JellyJelly was helping integrate Apple Pay into the iOS app. I worked closely with the co-founder of Venmo on it, which made the process both fast-paced and incredibly educational.",
      },
      {
        type: "heading",
        text: "The Setup",
      },
      {
        type: "paragraph",
        text: "JellyJelly was already using Stripe, which has solid Apple Pay support, but wiring it into a Swift app alongside a Supabase backend came with a few challenges. The goal was simple: a checkout flow that felt instant. Tap, Face ID, done. Any friction meant lost users.",
      },
      {
        type: "heading",
        text: "The Tricky Parts",
      },
      {
        type: "paragraph",
        text: "Getting merchant verification working took longer than expected. Apple and Stripe both have detailed documentation, but it is spread out, and setting up certificates and the sandbox environment took some trial and error. On the frontend, handling payment cancellations cleanly was critical. Missing a delegate callback could leave the UI in a broken state, so I had to trace the flow carefully and test edge cases.",
      },
      {
        type: "paragraph",
        text: "On the backend, I connected Stripe payment intents to Supabase to track transactions, update balances, and process webhooks for failed payments. I wrapped this logic in a small service layer to keep things readable and easier to maintain.",
      },
      {
        type: "heading",
        text: "What Made It Click",
      },
      {
        type: "paragraph",
        text: "Seeing how experienced engineers think about payments was eye-opening. Clear error messages and predictable behavior matter just as much as the happy path. I also learned the value of obsessive testing. Every scenario needs to work, from successful payments to cancellations and network failures.",
      },
      {
        type: "paragraph",
        text: "By the end, the Apple Pay flow felt exactly right. One tap, Face ID, confirmation, and you are done.",
      },
    ],
  },
  {
    slug: "getting-started-with-ai-security",
    title: "AI x Cybersecurity",
    category: "AI Security",
    date: "February 1, 2025",
    dateISO: "2025-02-01",
    readTime: "5 min read",
    tags: ["AI", "Cybersecurity", "Machine Learning", "Getting Started"],
    excerpt:
      "An introduction to how machine learning is revolutionizing threat detection and why every security professional should understand AI fundamentals.",
    content: [
      {
        type: "lead",
        text: "AI is already part of cybersecurity, not as hype but as a way to spot behavior that does not follow the rules. My interest in adversarial ML comes from understanding how these systems fail, and how defenders can use that knowledge to stay ahead.",
      },
      {
        type: "heading",
        text: "Why AI Belongs in Security",
      },
      {
        type: "paragraph",
        text: "Rule-based defenses work well against known threats, but attackers rarely repeat themselves. AI helps by learning what normal looks like and flagging deviations, even when no signature exists. At modern scale, this is essential. No team can manually inspect millions of events, but AI can reduce noise and surface the few cases that deserve human attention.",
      },
      {
        type: "heading",
        text: "Where AI Makes a Real Difference",
      },
      {
        type: "list",
        items: [
          "Malware detection that focuses on behavior instead of static signatures.",
          "Phishing detection using NLP to understand intent, structure, and language.",
          "Anomaly detection in network traffic using unsupervised learning.",
          "User behavior analysis to identify compromised or misused accounts.",
        ],
      },
      {
        type: "heading",
        text: "How I Approach Learning AI for Security",
      },
      {
        type: "paragraph",
        text: "I started with Python and core ML concepts like classification, clustering, and anomaly detection, then applied them to real security data such as logs, PCAPs, and malware samples. Simple models often reveal more than complex ones when you understand their limits.",
      },
      {
        type: "heading",
        text: "The Adversarial Reality",
      },
      {
        type: "paragraph",
        text: "AI is not a silver bullet. Models can be evaded, poisoned, or pushed out of distribution. In security, it is not enough for a model to be accurate. You need to know why it fired and how an attacker might try to bypass it. The strongest defenses come from understanding both the model and the adversary.",
      },
    ],
  },
  {
    slug: "nlp-content-analyzer",
    title: "Building an NLP Content Analyzer",
    category: "NLP",
    date: "September 20, 2024",
    dateISO: "2024-09-20",
    readTime: "4 min read",
    tags: ["Python", "NLP", "SEO", "Internship"],
    excerpt:
      "How I built an automated content analysis tool using Python and NLP at Fidelis Interactive to optimize web pages at scale.",
    content: [
      {
        type: "lead",
        text: "At Fidelis Interactive, I built a tool that analyzed web content using Natural Language Processing. The goal was to help the team optimize pages for search engines without manually reading through every article.",
      },
      {
        type: "heading",
        text: "Why We Needed It",
      },
      {
        type: "paragraph",
        text: "Evaluating SEO content is often manual and subjective. While keyword placement is easy to check, understanding whether a page truly covers a topic requires time-consuming reviews.",
      },
      {
        type: "paragraph",
        text: "I proposed and helped build a tool to automate this process which essentially helped in analyzing a page against high-ranking competitors to surface meaningful gaps in topical coverage.",
      },
      {
        type: "heading",
        text: "The Technical Approach",
      },
      {
        type: "paragraph",
        text: "The system was built in Python using spaCy for text processing and scikit-learn for similarity scoring. Pages were scraped, cleaned, and compared against a corpus of top-performing content for the same keywords.",
      },
      {
        type: "paragraph",
        text: "To move beyond keyword matching, we incorporated word embeddings to capture semantic relationships. This allowed the tool to identify missing concepts even when different terminology was used.",
      },
      {
        type: "heading",
        text: "The Results",
      },
      {
        type: "paragraph",
        text: "The tool generated clear, actionable recommendations, highlighting missing sections and frequently mentioned competitor concepts. This enabled targeted improvements instead of trial-and-error edits.",
      },
      {
        type: "paragraph",
        text: "To prevent over-optimization, I added a naturalness score based on readability and sentence flow, ensuring suggestions improved coverage without sacrificing clarity or user experience.",
      },
    ],
  },
  {
    slug: "first-commit",
    title: "First Commit",
    category: "Personal",
    date: "March 10, 2024",
    dateISO: "2024-03-10",
    readTime: "1 min read",
    tags: ["Personal", "Web Dev"],
    excerpt:
      "The first post on my portfolio site: why I built it and what I'm exploring.",
    content: [
      {
        type: "paragraph",
        text: "After weeks of collecting inspiration, sketching layouts, and making way too many changes, this site is finally live.",
      },
      {
        type: "paragraph",
        text: "I built this as a space to show who I am and track my growth as a developer. I'm incredibly curious to see how my style evolves over the years.",
      },
      {
        type: "paragraph",
        text: "Right now I'm focused on building experiences that feel smooth and stick with people. I'm also exploring how AI can be used to make a real difference and what niche of computer science I want to specialize in. If you want to see what I've been working on, check out my projects.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
