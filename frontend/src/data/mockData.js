// Mock data for portfolio - will be replaced with backend API calls later

export const personalInfo = {
  name: "Priyesh Singh",
  titles: [
    "AI/ML Developer",
    "React Developer",
    "Node.js Developer",
    "Full-Stack Engineer"
  ],
  bio: "Transforming ideas into interactive and seamless digital experiences with cutting-edge tech development. Specializing in building modern web applications with a focus on performance, accessibility, and user experience.",
  email: "priyesh.code@gmail.com",
  location: "India",
  github: "github.com/priyesh-11",
  linkedin: "linkedin.com/in/priyesh-code",
  twitter: "twitter.com/priyesh",
  instagram: "instagram.com/priyesh",
  about: [
    "I'm an enthusiast passionate about AI/ML, full-stack development, and creating impactful digital experiences. With a strong foundation in modern web technologies and machine learning, I bridge the gap between complex algorithms and user-friendly interfaces.",
    "My journey in tech started with a curiosity about how intelligent systems work, which led me to explore the fascinating world of artificial intelligence and web development. I believe in writing clean, maintainable code and creating solutions that make a real difference.",
    "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community. I'm always excited to collaborate on innovative projects that push the boundaries of what's possible."
  ],
  softSkills: [
    "Problem Solving",
    "Team Collaboration",
    "Communication",
    "Agile Methodology",
    "Critical Thinking",
    "Leadership"
  ],
  interests: [
    "Open Source",
    "Tech Blogging",
    "AI Research",
    "UI/UX Design"
  ]
};

export const skills = {
  frontend: [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "code" },
    { name: "TypeScript", icon: "file-code" },
    { name: "Tailwind CSS", icon: "palette" },
    { name: "HTML5", icon: "code-2" },
    { name: "CSS3", icon: "paintbrush" },
    { name: "JavaScript", icon: "braces" }
  ],
  backend: [
    { name: "Node.js", icon: "server" },
    { name: "Python", icon: "code" },
    { name: "Django", icon: "database" },
    { name: "Flask", icon: "flask-conical" },
    { name: "RESTful APIs", icon: "api" },
    { name: "GraphQL", icon: "network" }
  ],
  tools: [
    { name: "Git", icon: "git-branch" },
    { name: "Docker", icon: "container" },
    { name: "VS Code", icon: "code-2" },
    { name: "Figma", icon: "figma" },
    { name: "Firebase", icon: "flame" },
    { name: "Supabase", icon: "database" },
    { name: "PostgreSQL", icon: "database" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "AI Content Generator",
    description: "Intelligent content creation platform powered by advanced language models",
    longDescription: "A sophisticated AI-powered platform that generates high-quality content for blogs, social media, and marketing materials. Features include multi-format output, tone customization, and SEO optimization.",
    category: "AI/ML",
    techStack: ["React", "Python", "FastAPI", "OpenAI", "PostgreSQL"],
    role: "Full-Stack Developer & AI Integration",
    features: [
      "Multi-format content generation",
      "Real-time collaboration",
      "SEO-optimized outputs",
      "Custom tone and style settings"
    ],
    github: "https://github.com/priyesh-11/ai-content-gen",
    demo: "https://ai-content-demo.vercel.app",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop"
  },
  {
    id: 2,
    title: "TaskFlow Pro",
    description: "Modern project management and team collaboration platform",
    longDescription: "A comprehensive project management solution with real-time collaboration, Kanban boards, Gantt charts, and team analytics. Built for agile teams to streamline their workflow.",
    category: "Web Apps",
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Socket.io"],
    role: "Lead Developer",
    features: [
      "Real-time updates with WebSocket",
      "Drag-and-drop task management",
      "Team performance analytics",
      "Integration with Slack and GitHub"
    ],
    github: "https://github.com/priyesh-11/taskflow-pro",
    demo: "https://taskflow-demo.vercel.app",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=450&fit=crop"
  },
  {
    id: 3,
    title: "FitTrack Mobile",
    description: "AI-powered fitness tracking and personalized workout recommendation app",
    longDescription: "Mobile fitness application that uses machine learning to provide personalized workout plans, track progress, and offer nutrition recommendations based on user goals and activity patterns.",
    category: "Mobile Apps",
    techStack: ["React Native", "TensorFlow", "Firebase", "Python", "FastAPI"],
    role: "Mobile Developer & ML Engineer",
    features: [
      "AI-powered workout recommendations",
      "Progress tracking with charts",
      "Nutrition planning",
      "Social fitness challenges"
    ],
    github: "https://github.com/priyesh-11/fittrack",
    demo: "https://fittrack-demo.app",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=450&fit=crop"
  },
  {
    id: 4,
    title: "SmartAnalytics Dashboard",
    description: "Real-time business intelligence and data visualization platform",
    longDescription: "Enterprise-grade analytics dashboard with customizable widgets, real-time data processing, and predictive insights. Connects to multiple data sources and provides actionable business intelligence.",
    category: "Web Apps",
    techStack: ["React", "D3.js", "Python", "Pandas", "Redis", "Docker"],
    role: "Frontend Architect & Data Visualization",
    features: [
      "Customizable dashboard widgets",
      "Real-time data streaming",
      "Predictive analytics",
      "Export reports in multiple formats"
    ],
    github: "https://github.com/priyesh-11/smart-analytics",
    demo: "https://analytics-demo.vercel.app",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop"
  },
  {
    id: 5,
    title: "CodeMentor AI",
    description: "AI-powered code review and learning assistant for developers",
    longDescription: "An intelligent coding assistant that provides real-time code suggestions, identifies bugs, suggests optimizations, and helps developers learn best practices through interactive feedback.",
    category: "AI/ML",
    techStack: ["Python", "FastAPI", "React", "OpenAI", "PostgreSQL"],
    role: "AI/ML Engineer",
    features: [
      "Real-time code analysis",
      "Bug detection and fixes",
      "Best practice recommendations",
      "Interactive learning modules"
    ],
    github: "https://github.com/priyesh-11/codementor-ai",
    demo: "https://codementor-demo.vercel.app",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=450&fit=crop"
  },
  {
    id: 6,
    title: "EcoShop Marketplace",
    description: "Sustainable e-commerce platform connecting eco-friendly brands with consumers",
    longDescription: "A modern e-commerce platform focused on sustainable and eco-friendly products. Features include carbon footprint tracking, vendor management, and a community-driven review system.",
    category: "Web Apps",
    techStack: ["Next.js", "Stripe", "PostgreSQL", "Redis", "AWS S3"],
    role: "Full-Stack Developer",
    features: [
      "Secure payment processing",
      "Vendor dashboard",
      "Carbon footprint calculator",
      "Community reviews and ratings"
    ],
    github: "https://github.com/priyesh-11/ecoshop",
    demo: "https://ecoshop-demo.vercel.app",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=450&fit=crop"
  }
];

export const experience = [
  {
    id: 1,
    type: "work",
    company: "TechVision AI",
    role: "Senior Full-Stack Developer",
    date: "Jan 2023 - Present",
    achievements: [
      "Led development of AI-powered analytics platform serving 10K+ users",
      "Improved application performance by 40% through optimization",
      "Mentored team of 4 junior developers in modern web practices"
    ]
  },
  {
    id: 2,
    type: "work",
    company: "InnovateSoft Solutions",
    role: "Full-Stack Developer",
    date: "Jun 2021 - Dec 2022",
    achievements: [
      "Built and deployed 8+ production web applications",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Collaborated with UX team to redesign user interfaces"
    ]
  },
  {
    id: 3,
    type: "education",
    institution: "Indian Institute of Technology",
    degree: "B.Tech in Computer Science",
    date: "2017 - 2021",
    achievements: [
      "Specialized in Artificial Intelligence and Machine Learning",
      "Published research paper on neural network optimization",
      "Led university coding club with 200+ members"
    ]
  },
  {
    id: 4,
    type: "work",
    company: "StartupHub",
    role: "Frontend Developer Intern",
    date: "Jan 2021 - May 2021",
    achievements: [
      "Developed responsive web interfaces using React",
      "Contributed to company design system and component library",
      "Participated in agile development sprints"
    ]
  }
];

export const technologies = [
  { name: "HTML5", icon: "code-2" },
  { name: "CSS3", icon: "paintbrush" },
  { name: "JavaScript", icon: "braces" },
  { name: "TypeScript", icon: "file-code" },
  { name: "Python", icon: "code" },
  { name: "React.js", icon: "react" },
  { name: "Node.js", icon: "server" },
  { name: "Git", icon: "git-branch" },
  { name: "Docker", icon: "container" },
  { name: "Figma", icon: "figma" }
];