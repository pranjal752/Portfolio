export type SkillCategory =
  | "All"
  | "Frontend"
  | "Backend"
  | "Database & Cloud"
  | "AI & Geospatial"
  | "Tools";

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, "All">;
  brandColor: string;
  role: string;
  usedIn: string;
  level: "Core" | "Proficient" | "Exploring";
}

export interface ProjectStep {
  label: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  year: string;
  category: "Full-Stack" | "Backend & Tools";
  featured: boolean;
  repoUrl?: string;
  liveUrl?: string;
  stars?: number;
  forks?: number;
  accentFrom: string;
  accentTo: string;
  visualType: "vayu" | "nebula" | "droporbit" | "chai";
  tags: string[];
  metrics: { label: string; value: string }[];
  workflow: ProjectStep[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  status: string;
  note: string;
  coursework: string[];
}

export interface GitHubRepoSnapshot {
  fork: boolean;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

const email = "pranjalsinghrajput752@gmail.com";

export const PROFILE = {
  name: "Pranjal Singh",
  firstName: "Pranjal",
  lastName: "Singh",
  initials: "PS",
  handle: "pranjal752",
  role: "Full-Stack Developer",
  tagline: "Design-minded engineer crafting fast, visual, scalable web products.",
  bio: "I build end-to-end web applications — from real-time geospatial platforms like VAYU and live coding judges like Nebula to sleek backend architectures and tactile UI systems.",
  location: "Ghaziabad, India",
  timezone: "Asia/Kolkata",
  availability: "Available for Internships & Opportunities",
  email,
  photoPath: "/profile.jpg", // Drop your photo at public/profile.jpg to display automatically
  githubAvatarFallback: "https://avatars.githubusercontent.com/u/238054196?v=4",
  resumePath: "/resume.pdf", // Drop your resume at public/resume.pdf
  socials: {
    github: "https://github.com/pranjal752",
    linkedin: "https://www.linkedin.com", // Update with your LinkedIn URL
    x: "https://x.com", // Update with your X/Twitter URL
    leetcode: "https://leetcode.com", // Update with your LeetCode URL
    email: `mailto:${email}`,
  },
  githubStatsSnapshot: {
    publicRepos: 3,
    followers: 3,
    following: 3,
    totalStars: 2,
    totalForks: 3,
    joinedYear: 2025,
    activeSince: "Oct 2025",
  },
};

export const SKILLS: SkillItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    brandColor: "#ff4632",
    role: "App Router & SSR",
    usedIn: "VAYU 1.0, Portfolio",
    level: "Core",
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    brandColor: "#61DAFB",
    role: "Interactive UI Systems",
    usedIn: "VAYU 1.0, Nebula",
    level: "Core",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    brandColor: "#3178C6",
    role: "Type-Safe Architecture",
    usedIn: "VAYU 1.0",
    level: "Core",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend",
    brandColor: "#F7DF1E",
    role: "ES2024+ & Async Flows",
    usedIn: "VAYU, Nebula, Chai Backend",
    level: "Core",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "Frontend",
    brandColor: "#06B6D4",
    role: "Design Systems & Styling",
    usedIn: "VAYU 1.0, Nebula",
    level: "Core",
  },
  {
    id: "framermotion",
    name: "Framer Motion",
    category: "Frontend",
    brandColor: "#F54896",
    role: "Physics & Micro-Interactions",
    usedIn: "VAYU 1.0, Nebula",
    level: "Core",
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Frontend",
    brandColor: "#E34F26",
    role: "Semantic & Accessible Markup",
    usedIn: "Web Platforms",
    level: "Core",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Frontend",
    brandColor: "#1572B6",
    role: "Layouts & Keyframe Motion",
    usedIn: "VAYU, Nebula",
    level: "Core",
  },
  {
    id: "zustand",
    name: "Zustand",
    category: "Frontend",
    brandColor: "#f59e0b",
    role: "Lightweight Client State",
    usedIn: "VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "radix",
    name: "Radix UI",
    category: "Frontend",
    brandColor: "#a855f7",
    role: "Accessible Primitives",
    usedIn: "VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "recharts",
    name: "Recharts",
    category: "Frontend",
    brandColor: "#ff6857",
    role: "Data Visualizations",
    usedIn: "VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    brandColor: "#5FA04E",
    role: "Server Runtime & APIs",
    usedIn: "Chai Backend, Nebula",
    level: "Core",
  },
  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    brandColor: "#ff6857",
    role: "REST APIs & Middleware",
    usedIn: "Chai Backend, Nebula",
    level: "Core",
  },
  {
    id: "socketio",
    name: "Socket.IO",
    category: "Backend",
    brandColor: "#10b981",
    role: "Real-Time Event Streams",
    usedIn: "Nebula, VAYU",
    level: "Proficient",
  },
  {
    id: "jwt",
    name: "JWT & Auth",
    category: "Backend",
    brandColor: "#EC4899",
    role: "RBAC & Session Security",
    usedIn: "Chai Backend, VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "restapi",
    name: "REST APIs",
    category: "Backend",
    brandColor: "#ff4632",
    role: "Scalable Endpoint Design",
    usedIn: "Full-Stack Builds",
    level: "Core",
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Database & Cloud",
    brandColor: "#3ECF8E",
    role: "Postgres, Auth & SSR",
    usedIn: "VAYU 1.0",
    level: "Core",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Database & Cloud",
    brandColor: "#4169E1",
    role: "Relational Data & PL/pgSQL",
    usedIn: "VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database & Cloud",
    brandColor: "#47A248",
    role: "Document Modeling & Aggregation",
    usedIn: "Chai Backend, Nebula",
    level: "Core",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Database & Cloud",
    brandColor: "#ff6857",
    role: "Edge Deployments & CI",
    usedIn: "Nebula, VAYU 1.0",
    level: "Core",
  },
  {
    id: "cloudinary",
    name: "Cloudinary",
    category: "Database & Cloud",
    brandColor: "#3448C5",
    role: "Media Pipelines & Uploads",
    usedIn: "Chai Backend",
    level: "Proficient",
  },
  {
    id: "gemini",
    name: "Gemini AI",
    category: "AI & Geospatial",
    brandColor: "#4E82EE",
    role: "AI Advisories & Insights",
    usedIn: "VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "anthropic",
    name: "Anthropic SDK",
    category: "AI & Geospatial",
    brandColor: "#D97757",
    role: "LLM Reasoning Workflows",
    usedIn: "VAYU 1.0",
    level: "Exploring",
  },
  {
    id: "mapbox",
    name: "Mapbox GL",
    category: "AI & Geospatial",
    brandColor: "#4264FB",
    role: "Interactive Vector Maps",
    usedIn: "VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "leaflet",
    name: "Leaflet",
    category: "AI & Geospatial",
    brandColor: "#199900",
    role: "AQI Heatmaps & Layers",
    usedIn: "VAYU 1.0",
    level: "Proficient",
  },
  {
    id: "git",
    name: "Git",
    category: "Tools",
    brandColor: "#F05032",
    role: "Version Control & Flows",
    usedIn: "All Repositories",
    level: "Core",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Tools",
    brandColor: "#ff4632",
    role: "Collaboration & Reviews",
    usedIn: "Public repositories",
    level: "Core",
  },
  {
    id: "vite",
    name: "Vite",
    category: "Tools",
    brandColor: "#646CFF",
    role: "Fast Frontend Tooling",
    usedIn: "Nebula",
    level: "Proficient",
  },
  {
    id: "postman",
    name: "Postman",
    category: "Tools",
    brandColor: "#FF6C37",
    role: "API Testing & Specs",
    usedIn: "Chai Backend, Nebula",
    level: "Proficient",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "Database & Cloud",
  "AI & Geospatial",
  "Tools",
];

export const PROJECT_SPOTLIGHT = {
  id: "utsuro",
  title: "UTSURO",
  tagline: "Enter Another Reality",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "vayu",
    liveUrl: "https://vayu10.vercel.app",
    title: "VAYU 1.0",
    tagline: "Hyper-local Air Quality Intelligence Platform",
    description:
      "Maps local air quality alongside satellite fire detections and gives residents health guidance.",
    longDescription:
      "VAYU (Sanskrit for wind/air) transforms raw environmental data into clear, neighborhood-level decisions. Citizens get instant GPS-powered AQI tracking, personalized advisories, and trend analytics; city teams get RBAC-secured dashboards powered by NASA FIRMS biomass burning detection and Sentinel Hub imagery.",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    repoUrl: "https://github.com/pranjal752/Vayu1.0",
    stars: 2,
    forks: 3,
    accentFrom: "#ff4632",
    accentTo: "#ff7565",
    visualType: "vayu",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Mapbox GL",
      "Leaflet",
      "Recharts",
      "Gemini AI",
      "Zustand",
      "Framer Motion",
    ],
    metrics: [
      { label: "Language", value: "TypeScript" },
      { label: "Stars / Forks", value: "2 / 3" },
      { label: "Portals", value: "Citizen + Admin" },
    ],
    workflow: [
      {
        label: "01",
        title: "Find local air quality readings",
        detail: "VAYU uses GPS to identify the user?s ward and retrieve local air quality readings.",
      },
      {
        label: "02",
        title: "Map nearby fires",
        detail: "The map combines those readings with NASA FIRMS fire detections and Sentinel Hub imagery.",
      },
      {
        label: "03",
        title: "Explain changes to residents",
        detail: "When pollution levels rise, residents get plain-language guidance based on the pollutants detected.",
      },
      {
        label: "04",
        title: "For city teams",
        detail: "A separate dashboard lets authorized city administrators monitor conditions and refresh readings.",
      },
    ],
  },
  {
    id: "nebula",
    title: "Nebula",
    tagline: "Real-Time Competitive Programming & Online Judge",
    description:
      "Runs submissions against hidden tests and updates the leaderboard as results arrive.",
    longDescription:
      "Built for coders who love instant feedback. Nebula lets users browse curated algorithmic problems, author solutions in a rich browser editor, run submissions against hidden test suites, and watch rankings update live over WebSockets.",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    repoUrl: "https://github.com/pranjal752/Nebula-4-",

    accentFrom: "#d82b18",
    accentTo: "#f43f5e",
    visualType: "nebula",
    tags: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Monaco",
      "Tailwind CSS",
    ],
    metrics: [
      { label: "Editor", value: "Monaco" },
      { label: "Realtime", value: "Socket.IO" },
      { label: "Tests", value: "Hidden cases" },
    ],
    workflow: [
      {
        label: "01",
        title: "Choose a challenge",
        detail: "Developers filter problems by difficulty and review the constraints and sample tests.",
      },
      {
        label: "02",
        title: "Write a solution",
        detail: "The selected problem opens alongside a Monaco editor where developers write and submit code.",
      },
      {
        label: "03",
        title: "Check the submission",
        detail: "The Express backend runs the submission against hidden tests and returns a verdict.",
      },
      {
        label: "04",
        title: "Update the leaderboard",
        detail: "When a solution passes, Socket.IO sends the result and updated rankings to connected participants.",
      },
    ],
  },
  {
    id: "droporbit",
    title: "DropOrbit & Sudarshan",
    tagline: "Direct Nearby & Privacy-First File Sharing",
    description:
      "Two prototypes for discovering nearby devices and sending files directly between them.",
    longDescription:
      "A pair of focused file-transfer experiments (DropOrbit, Sudashan, and NearDrop) exploring clean peer discovery, direct transmission UX, minimal trust surfaces, and calm visual clarity.",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    accentFrom: "#ff4632",
    accentTo: "#ff6857",
    visualType: "droporbit",
    tags: ["Next.js", "TypeScript", "Web APIs", "Realtime UX", "Peer Discovery"],
    metrics: [
      { label: "Focus", value: "Direct P2P" },
      { label: "Repos", value: "3 Concepts" },
      { label: "UX Goal", value: "Zero Friction" },
    ],
    workflow: [
      {
        label: "01",
        title: "Nearby Discovery",
        detail: "Surface local peers instantly with clean visual radar feedback and zero account walls.",
      },
      {
        label: "02",
        title: "Direct Handshake",
        detail: "Pair sender and receiver explicitly so transfers stay private and under user control.",
      },
      {
        label: "03",
        title: "Progress Feedback",
        detail: "Clear transfer states, cancellation controls, and tactile confirmation animations.",
      },
    ],
  },
  {
    id: "chai-backend",
    title: "Chai Backend",
    tagline: "Production-Pattern Express 5 & MongoDB API",
    description:
      "An Express API for account authentication, media uploads and paginated feeds backed by MongoDB.",
    longDescription:
      "A clean backend architecture sandbox built with modern Express 5 and Mongoose 9, emphasizing structured controllers, reusable error handling, secure token rotation, and real media upload workflows.",
    year: "2026",
    category: "Backend & Tools",
    featured: true,
    repoUrl: "https://github.com/pranjal752/chai-backend",
    accentFrom: "#b61808",
    accentTo: "#f59e0b",
    visualType: "chai",
    tags: ["Node.js", "Express", "MongoDB", "JWT", "Cloudinary", "Bcrypt", "REST APIs"],
    metrics: [
      { label: "Framework", value: "Express 5" },
      { label: "ORM", value: "Mongoose 9" },
      { label: "Media", value: "Cloudinary" },
    ],
    workflow: [
      {
        label: "01",
        title: "Auth & Security",
        detail: "Access/refresh JWT flow with HttpOnly cookies, CORS policy, and Bcrypt credential hashing.",
      },
      {
        label: "02",
        title: "Media Pipeline",
        detail: "Multer disk staging streamed cleanly into Cloudinary with automatic cleanup handling.",
      },
      {
        label: "03",
        title: "Data Modeling",
        detail: "Mongoose schemas paired with aggregate-paginate-v2 for fast, scalable feed queries.",
      },
    ],
  },
];

export const WORK_EXPERIENCE = [
  {
    role: "IT Intern",
    company: "Impulse India Advisory Services",
    period: "15 May \u2013 14 August 2026",
    duration: "3 months",
    certificate: "/certificates/impulse-india-internship.pdf",
    highlights: [
      { lead: "Supported day-to-day", focus: "database management", end: " for the IT department." },
      { lead: "Worked with the core team to prepare", focus: "database reports", end: "." },
      { lead: "Participated in regular", focus: "data reviews, system testing and technical documentation", end: "." },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Raj Kumar Goel Institute of Technology",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Information Technology",
    period: "2024 — 2028",
    location: "Ghaziabad, Uttar Pradesh, India",
    status: "In Progress",
    note: "",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Web Engineering",
      "Computer Networks",
      "Operating Systems",
    ],
  },
];

export const HACKATHONS = [
  {
    title: "Hack Front",
    milestone: "Built Kirova AI with Team Sudarshan to help technicians investigate equipment faults.",
    location: "IIIT Delhi",
    photos: [
      { src: "/hackathons/front-12.webp", ratio: "16 / 9", alt: "Hack Front group portrait outside IIIT Delhi" },
      { src: "/hackathons/front-2.webp", ratio: "4 / 3", alt: "IIIT Delhi campus sign in the evening light" },
      { src: "/hackathons/front-1.webp", ratio: "16 / 9", alt: "Hack Front participants working in the lecture hall" },
      { src: "/hackathons/front-9.webp", ratio: "16 / 9", alt: "Participants holding a team placard in the lecture hall" },
      { src: "/hackathons/front-7.webp", ratio: "16 / 9", alt: "Seven participants standing together on the campus steps" },
      { src: "/hackathons/front-8.webp", ratio: "4 / 3", alt: "Group portrait in the hallway at Hack Front" },
      { src: "/hackathons/front-3.webp", ratio: "4 / 3", alt: "Garden walkway beside the glass-fronted campus building" },
      { src: "/hackathons/front-5.webp", ratio: "16 / 9", alt: "Outdoor selfie with the group on the steps" },
      { src: "/hackathons/front-11.webp", ratio: "16 / 9", alt: "Participants wearing their event badges in the courtyard" },
      { src: "/hackathons/front-6.webp", ratio: "16 / 9", alt: "Participants taking a selfie from their seats in the auditorium" },
      { src: "/hackathons/front-4.webp", ratio: "16 / 9", alt: "Participants posing on the steps outside IIIT Delhi" },
      { src: "/hackathons/front-10.webp", ratio: "16 / 9", alt: "Close-up group selfie outside the venue" },
    ],
  },
  {
    title: "Binary Hacks 4.0",
    milestone: "Competed with Team Amogh at RKGIT.",
    location: "RKGIT Ghaziabad",
    photos: [
      { src: "/hackathons/binary-1.webp", ratio: "4 / 3", alt: "Team Amogh at Binary Hacks 4.0" },
      { src: "/hackathons/binary-2.webp", ratio: "3 / 2", alt: "Four teammates seated with laptops in the hackathon hall" },
      { src: "/hackathons/binary-3.webp", ratio: "1015 / 970", alt: "Six Binary Hacks participant badges for Team Amogh" },
      { src: "/hackathons/binary-4.webp", ratio: "4 / 3", alt: "Team selfie in the auditorium" },
    ],
  },
  {
    title: "Hacknovate 7.0",
    milestone: "Collaborated with teammates at ABESIT during Hacknovate 7.0.",
    location: "ABESIT Ghaziabad",
    photos: [
      { src: "/hackathons/hacknovate-4.webp", ratio: "4 / 3", alt: "Group photo in front of the Hacknovate 7.0 banner" },
      { src: "/hackathons/hacknovate-2.webp", ratio: "3 / 4", alt: "Team members working together at their laptops" },
      { src: "/hackathons/hacknovate-3.webp", ratio: "3 / 4", alt: "Two teammates taking a selfie at the hackathon" },
      { src: "/hackathons/hacknovate-1.webp", ratio: "1600 / 1564", alt: "Hacknovate participant badge, notebook, T-shirt and bottle" },
    ],
  },
];

export const FALLBACK_REPOS: GitHubRepoSnapshot[] = [
  {
    name: "chai-backend",
    fork: false,
    description: "A video series on backend in javascript",
    html_url: "https://github.com/pranjal752/chai-backend",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-09-30T21:22:27Z",
  },
  {
    name: "Vayu1.0",
    fork: false,
    description: null,
    html_url: "https://github.com/pranjal752/Vayu1.0",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 2,
    forks_count: 3,
    pushed_at: "2026-04-05T13:02:45Z",
  },
  {
    name: "Nebula-4-",
    fork: true,
    description: null,
    html_url: "https://github.com/pranjal752/Nebula-4-",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-02-25T10:29:11Z",
  },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  HTML: "#E34F26",
  CSS: "#1572B6",
  PLpgSQL: "#4169E1",
  Python: "#3776AB",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "hackathons", label: "Hackathons" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];
