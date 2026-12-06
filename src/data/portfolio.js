// All site content lives here. Edit this file to update your info.

export const profile = {
  name: "Samreen Khubaib",
  initials: "SK",
  title: "Full Stack Software Engineer",
  focus: "MERN Stack · AI & LLM Integration",
  email: "samreenkhubaib@gmail.com",
  phone: "+92 319 6590515",
  linkedin: "https://linkedin.com/in/samreen-khubaib",
  github: "https://github.com/Samreen-Khubaib",
  location: "Lahore, Pakistan",
  intro:
    "I build production web apps, mobile backends and real-time voice AI agents, from the database to the pixels.",
  summary:
    "Full Stack Software Engineer with hands-on experience building scalable, production-ready web applications using the MERN stack, Next.js, and NestJS. Strong in RESTful API design, real-time communication (Socket.IO, WebRTC), and integrating AI/LLM capabilities such as conversational and voice-based agents. Experienced in third-party API integrations, including payment and email services. Proficient with both SQL and NoSQL databases, delivering clean, maintainable code in Agile, cross-functional teams.",
};

export const rotating = ["voice AI agents", "MERN products", "LLM features", "real-time apps", "mobile backends"];

export const stats = [
  { value: 5, suffix: "", label: "Roles & internships" },
  { value: 3, suffix: "", label: "AI-powered projects" },
  { value: 20, suffix: "+", label: "Technologies in daily use" },
  { value: 3.56, suffix: "", label: "CGPA out of 4.00", decimals: 2 },
];

export const projects = [
  {
    id: "tastiqo-proj",
    name: "Tastiqo",
    tagline: "AI-powered recipe & meal planning platform",
    role: "Junior Software Engineer · OptimaGeeks",
    period: "Nov 2026 – Present",
    description:
      "An AI recipe and meal-planning app that reads the user's location to detect season and local ingredient availability, then generates personalised recipes around what is actually in season.",
    highlights: [
      "Meal planning across breakfast, lunch, dinner, snacks and dessert with reminders, plus a guided cook mode with step-by-step timers",
      "AI chat assistant for in-recipe questions, powered by Gemini and OpenAI",
      "Full account management, an admin panel for users, recipes and content, and Google AdMob monetisation",
    ],
    stack: ["Flutter", "NestJS", "Prisma", "PostgreSQL", "Redis / BullMQ", "Socket.IO", "Next.js", "Tailwind CSS", "Docker", "Gemini", "OpenAI"],
    link: "https://tastiqo.optimageeks.com/",
    linkLabel: "Visit Tastiqo",
  },
  {
    id: "voice-agent",
    name: "AI Voice Interview Screening Agent",
    tagline: "First-round interviews, run by a real-time voice agent",
    role: "Software Engineer Intern · OptimaGeeks",
    period: "Aug – Nov 2026",
    description:
      "An end-to-end platform that automates first-round recruitment interviews, replacing manual phone screens with a real-time voice conversation.",
    highlights: [
      "Low-latency agent that asks role-specific questions, handles interruptions naturally and records answers",
      "Candidate scoring and evaluation reports, so recruiters read structured results instead of full recordings",
      "Automated email invitations and notifications over SMTP",
    ],
    stack: ["LiveKit", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "OpenRouter", "STT / TTS", "SMTP", "Docker"],
  },
  {
    id: "shopsphere",
    name: "ShopSphere",
    tagline: "A futuristic shopping experience (FYP)",
    role: "Full Stack Developer · Team Lead",
    period: "2025 – 2026",
    description: "A MERN e-commerce platform with multi-role access (User, Seller, Admin) and an AI layer built end to end.",
    highlights: [
      "NLP chatbot: Hugging Face embeddings for semantic search, Groq API and Web Speech API voice input",
      "Recommendation engine using embeddings and cosine similarity on order history",
      "AR virtual try-on (MediaPipe, TensorFlow.js) and WebRTC live commerce with Socket.IO chat",
    ],
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Firebase", "TensorFlow.js", "WebRTC", "Groq"],
    link: "https://github.com/memoonaajmal/FYPSHOPSPHERE",
  },
  {
    id: "ticketing",
    name: "Train Ticket Booking",
    tagline: "Full-stack reservation system",
    role: "Full Stack Developer",
    period: "Personal project",
    description:
      "A train ticket reservation system with JWT authentication and a booking workflow that issues a unique ticket ID per reservation for full traceability.",
    highlights: ["Stateless sessions with JWT", "Consistent backend-to-database communication for accurate data"],
    stack: ["Node.js", "Express", "PostgreSQL", "JavaScript", "HTML / CSS"],
    link: "https://github.com/Samreen-Khubaib/Train-Ticket-Management-system",
  },
];

export const experience = [
  {
    id: "og-junior",
    role: "Junior Software Engineer",
    org: "OptimaGeeks",
    period: "Nov 2026 – Present",
    project: "Tastiqo · AI-powered recipe & meal planning",
    stack: ["Flutter", "NestJS", "Prisma", "PostgreSQL", "Redis / BullMQ", "Socket.IO", "Next.js", "Tailwind", "AdMob", "Docker", "Gemini", "OpenAI"],
    points: [
      "Built an AI recipe and meal-planning app that reads the user's location to detect season and local ingredient availability, then generates personalised recipes around what is in season.",
      "Built meal planning across breakfast, lunch, dinner, snacks and dessert with reminders, a guided cook mode with step-by-step timers, and an AI chat assistant.",
      "Delivered account management (auth, password reset, profile, cooking history, meal settings) and an admin panel for users, recipes and content.",
      "Added in-app ad monetisation via Google AdMob.",
    ],
  },
  {
    id: "og-intern",
    role: "Software Engineer Intern",
    org: "OptimaGeeks",
    period: "Aug 2026 – Nov 2026",
    project: "AI Voice Interview Screening Agent",
    stack: ["LiveKit", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "OpenRouter", "STT/TTS", "SMTP", "Docker"],
    points: [
      "Built an end-to-end platform that automates first-round interviews with a real-time voice conversation.",
      "Built a low-latency conversational agent that handles interruptions naturally and records candidate answers.",
      "Generated scoring and evaluation reports with automated email invitations and notifications.",
    ],
  },
  {
    id: "endless-invo",
    role: "Node.js Backend Developer",
    org: "Endless Invo",
    period: "Sep 2025 – Dec 2025",
    project: "Tabna Academy · Policy Zone",
    stack: ["Node.js", "Express", "Stripe", "SendGrid", "AWS S3", "EC2", "Nginx", "PM2", "Socket.IO"],
    points: [
      "Tabna Academy: an online learning platform where teachers and admins upload courses and students enroll and complete them.",
      "Policy Zone: APIs to create and manage policies with separate editor and admin access, plus endpoints to retrieve policies and their versions.",
      "Integrated Stripe, SendGrid / Nodemailer and AWS S3; added real-time features with Socket.IO.",
      "Provisioned AWS EC2 from scratch with Nginx, PM2 and UFW rules, and shipped through a Git CI/CD pipeline.",
    ],
  },
  {
    id: "humanity-alliance",
    role: "Backend Developer Intern",
    org: "Humanity Alliance Organization",
    period: "Jul 2025 – Aug 2025",
    stack: ["Node.js", "Express", "PostgreSQL"],
    points: ["Built REST APIs with Node.js and Express.js; handled schema design and database operations in PostgreSQL."],
  },
  {
    id: "developers-hub",
    role: "Frontend Developer Intern",
    org: "Developers.Hub Corporation",
    period: "Jul 2025 – Aug 2025",
    stack: ["React", "Vercel"],
    points: ["Built responsive, accessible React.js components for dashboards and profile modules; deployed on Vercel."],
  },
];

export const stack = [
  { label: "Frontend", items: ["React.js", "Next.js", "Redux", "HTML / CSS", "CSS Modules", "Responsive Design"] },
  { label: "Backend", items: ["Node.js", "Express.js", "NestJS", "REST APIs", "Socket.IO", "WebSockets", "WebRTC", "SMTP", "Drizzle ORM", "Prisma ORM"] },
  { label: "AI / ML", items: ["LLM Integration", "OpenRouter", "Conversational AI", "Speech-to-Text", "Text-to-Speech", "NLP", "Hugging Face Embeddings", "Recommendation Systems", "LiveKit", "Voice AI Agents"] },
  { label: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL", "Firebase Firestore"] },
  { label: "Cloud & DevOps", items: ["AWS (S3, EC2, CloudFront)", "Vercel", "Nginx", "PM2", "Docker", "Git / GitHub"] },
  { label: "Languages", items: ["JavaScript", "TypeScript", "Dart", "Flutter", "C", "C++", "Java"] },
  { label: "AI dev tools", items: ["Claude Code", "Cursor", "AI-assisted coding"] },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  school: "COMSATS University Islamabad, Lahore Campus",
  period: "Sep 2022 – Jul 2026",
  cgpa: 3.56,
  fyp: "ShopSphere, a futuristic shopping experience",
};
