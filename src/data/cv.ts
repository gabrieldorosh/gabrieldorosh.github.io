// Text version of cv/gabriel-dorosh-cv.tex. Keep the two in step.
export interface CvEntry {
  title: string;
  role: string;
  place?: string;
  dates: string;
  /** Decimal years, used to draw the timeline. No end means it is still going. */
  start: number;
  end?: number;
  href?: string;
  points: string[];
}

export const profile =
  "Computer science graduate with software development, ML, IT support, commercial automation, and customer-facing experience. I've built Python automation tools with web interfaces that are used daily within commercial operations, and a full-stack booking platform.";

export const notice = "One week notice period";

export const experience: CvEntry[] = [
  {
    title: "Wireless Logic",
    role: "Supply Chain & Router Support",
    place: "Maidenhead, UK",
    dates: "Sept 2026 – Present",
    start: 2026.67,
    points: [
      "Built a Python tool with a web interface that configures routers in parallel, generates configuration sheets, and automates other menial tasks, cutting end-to-end time for 10 routers from 53 minutes to 15.",
      "Built a Chrome extension that extracts order information from Zendesk, fills required Zendesk fields, and imports the data across to Sage X3, flagging invalid information.",
      "Process IoT SIM and router hardware orders in Zendesk and Sage X3, preparing and configuring devices.",
    ],
  },
  {
    title: "Rusutsu Resort International Ski School",
    role: "International Ski Instructor",
    place: "Rusutsu, Japan",
    dates: "Nov 2022 – Apr 2023",
    start: 2022.83,
    end: 2023.33,
    points: [
      "Tailored lessons to students of all ages and abilities, from bunny slope to black diamonds, adapting explanations whilst managing client safety and enjoyment in a fast paced and volatile environment.",
      "Was requested by name by returning guests. Gained new qualifications throughout the season.",
    ],
  },
  {
    title: "Quadranet Systems",
    role: "Support Analyst",
    place: "Stokenchurch, UK",
    dates: "Jul 2022 – Sept 2022",
    start: 2022.5,
    end: 2022.75,
    points: [
      "Provided first line remote support for proprietary point-of-sale systems in hospitality, diagnosing networking, software, and printer issues.",
      "Managed and prioritised tickets, configured till systems to client needs, documented repeat errors, and communicated updates in clear non-technical language.",
    ],
  },
];

export const projects: CvEntry[] = [
  {
    title: "Maidenhead Central",
    role: "TypeScript, Next.js, React, Prisma, MongoDB",
    dates: "2024 – Present",
    start: 2024,
    href: "/projects/maidenhead-central/",
    points: [
      "Built a full-stack property-booking platform from business requirements, created to support direct bookings and reduce reliance on third-party platforms.",
      "Implemented credential and Google OAuth authentication, guest and host dashboards, listing management, booking requests, and conflict-aware calendar synchronisations.",
    ],
  },
  {
    title: "NookCore",
    role: "Java, Paper API, Maven, JUnit, Git",
    dates: "2025 – Present",
    start: 2025,
    href: "/projects/nookcore/",
    points: [
      "Develop and maintain a custom Java server plugin, handling event driven protection, permissions, command behaviour, and user-facing error handling, with JUnit tests before each deployment.",
      "Run the infrastructure for my own Minecraft server, including hosting, DNS, security, and hourly off-site backups, and restored service after a host fault.",
    ],
  },
  {
    title: "Predictive Analysis of Counter-Strike Player Statistics",
    role: "Python, pandas, scikit-learn",
    dates: "2025 – 2026",
    start: 2025.67,
    end: 2026.5,
    href: "/projects/predictive-analysis/",
    points: [
      "Built a reproducible ML pipeline for data collection, cleansing, feature engineering, training and evaluation, using 63,010 player-map records covering 1,795 players.",
      "Used chronological splitting and shifted histories to prevent data leakage. The selected ensemble reached 0.630 test ROC-AUC.",
    ],
  },
];

export const education: CvEntry[] = [
  {
    title: "University of Reading",
    role: "BSc Computer Science",
    place: "Reading, UK",
    dates: "Sept 2023 – Dec 2026",
    start: 2023.67,
    end: 2026.99,
    points: [
      "Programming in C/C++ (87%), Artificial Intelligence and Machine Learning (83%), Data Structures and Algorithms (75%), and Programming in Python (70%).",
    ],
  },
  {
    title: "Sir William Borlase's Grammar School",
    role: "A Levels: Computer Science, Mathematics, Further Mathematics and Physics",
    place: "Marlow, UK",
    dates: "Sept 2014 – Jun 2021",
    start: 2014.67,
    end: 2021.5,
    points: [],
  },
];

export const volunteering: CvEntry[] = [
  {
    title: "Maidenhead for Ukraine",
    role: "Volunteer Driver and Logistics Support",
    place: "Maidenhead, UK and Ukraine",
    dates: "Feb 2022 – Present",
    start: 2022.1,
    points: [
      "Drove a van stocked with essential aid from England across Europe and into Ukraine, transferring the supplies to local contacts for further distribution.",
      "Continue to support UK loading and logistics.",
    ],
  },
];

export const skills = [
  { name: "Languages", items: "Python, TypeScript/JavaScript, HTML/CSS, SQL, Java" },
  { name: "Web and backend", items: "Flask, Node.js, React, Next.js, REST APIs, MongoDB, Prisma, Chrome extensions" },
  { name: "AI and data", items: "pandas, NumPy, scikit-learn, model evaluation, Claude Code/ChatGPT Codex" },
  { name: "Tools and integrations", items: "Git, GitHub, Docker, Vercel, OAuth, Resend, iCal/ICS, Maven, JUnit, CLI administration" },
];

export const additional = [
  "Full UK driving licence",
  "Elementary German",
  "NZSIA Level 1 Ski Instructor",
  "NZSIA Children's Level 1",
  "SAJ Grade 2",
  "AST Level 1",
];
