export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  problemStatement: string;
  solution: string;
  architectureWorkflow: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  futureScope: string[];
  image: string;
  githubUrl: string;
  demoUrl: string;
  badge?: string;
  timeline: string;
}

export interface SkillDetail {
  name: string;
  icon: string;
  level: number;
  description: string;
  projectsUsedIn: string[];
  learningJourney: string;
  relatedTech: string[];
  confidence: "Expert" | "Advanced" | "Proficient";
}

export interface SkillCategory {
  category: string;
  skills: SkillDetail[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  project: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  icon: string;
  color: string;
}

export const PERSONAL_INFO = {
  name: "Yazhini Prithika K",
  shortName: "Yazhini Prithika",
  role: "Software Developer | Java Full Stack | AI & ML Enthusiast",
  roles: [
    "Software Developer",
    "Java Full Stack Developer",
    "AI Enthusiast",
    "Problem Solver"
  ],
  location: "Karur, Tamil Nadu, India",
  email: "yazhiniprithika.k@gmail.com",
  phone: "+91 98765 43210",
  degree: "B.Tech Computer Science and Business Systems",
  college: "V.S.B Engineering College",
  cgpa: "8.15",
  objective:
    "Passionate Computer Science and Business Systems student with a strong interest in Software Development, Artificial Intelligence, and Data Analytics. I enjoy solving real-world problems through technology and continuously learning modern software development practices.",
  brandKeywords: [
    "Innovation",
    "Clean Code",
    "Problem Solver",
    "AI Builder",
    "Java Developer",
    "Full Stack Developer",
    "Continuous Learner",
    "Creative Thinker"
  ],
  socials: {
    github: "https://github.com/Yazhiniprithika08",
    linkedin: "https://linkedin.com/in/yazhini-prithika",
    leetcode: "https://leetcode.com/YazhiniPrithika",
    hackerrank: "https://hackerrank.com/YazhiniPrithika"
  }
};

export const STORYTELLING_CARDS = [
  {
    id: "who-i-am",
    title: "Who I Am",
    subtitle: "Engineer & Continuous Innovator",
    content:
      "I am a Computer Science & Business Systems engineering student combining deep technical mastery in Java, Spring Boot, and Machine Learning with strategic business logic. I build applications that bridge complex backend architecture with intuitive user experiences.",
    icon: "User",
    gradient: "from-[#6c63ff] to-indigo-600"
  },
  {
    id: "what-drives-me",
    title: "What Drives Me",
    subtitle: "Solving Real-World Complexity",
    content:
      "I thrive on turning raw data and complex algorithms into practical, elegant tools. Whether optimizing API latency in Java microservices or training computer vision models to diagnose crop diseases, I am motivated by real human impact.",
    icon: "Zap",
    gradient: "from-[#00e5ff] to-teal-500"
  },
  {
    id: "career-vision",
    title: "Career Vision",
    subtitle: "Building Scalable AI-Driven Enterprise Systems",
    content:
      "My goal is to engineer resilient, high-throughput software and intelligent agentic AI systems at top tech companies. I aim to write clean, maintainable code that scales seamlessly to millions of users.",
    icon: "Target",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: "learning-now",
    title: "What I'm Currently Learning",
    subtitle: "Agentic AI & Cloud Native Architecture",
    content:
      "Expanding my expertise into Google Gemini API workflows, Docker containerization, Kubernetes orchestration, and advanced System Design patterns to build next-generation full stack platforms.",
    icon: "Sparkles",
    gradient: "from-amber-400 to-orange-500"
  }
];

export const CAREER_ROADMAP = [
  {
    year: "2023",
    title: "Started B.Tech Degree",
    institution: "V.S.B Engineering College",
    description: "Enrolled in B.Tech Computer Science and Business Systems, mastering core DSA, OS, and Database principles.",
    icon: "GraduationCap",
    status: "Completed"
  },
  {
    year: "2023 - 2024",
    title: "Mastered Java & OOP",
    institution: "Core Software Engineering",
    description: "Deep-dived into Object-Oriented Programming, Java Concurrency, Data Structures, and relational database schema design.",
    icon: "Coffee",
    status: "Completed"
  },
  {
    year: "2024",
    title: "Built AI & NLP Projects",
    institution: "TensorFlow & Gemini Research",
    description: "Developed deep learning models, Convolutional Neural Networks (CNN), and dialect-aware NLP text transformation engines.",
    icon: "Cpu",
    status: "Completed"
  },
  {
    year: "2024",
    title: "Infosys Springboard AI Internship",
    institution: "Infosys Springboard",
    description: "Mentored internship building Plant DocBot—an AI plant disease diagnostic platform leveraging TensorFlow & MySQL.",
    icon: "Briefcase",
    status: "Completed"
  },
  {
    year: "2024 - 2025",
    title: "Java Full Stack Development",
    institution: "Spring Boot & RESTful APIs",
    description: "Architected enterprise lead qualification microservices with Spring Boot, MongoDB, and Gemini API intelligence.",
    icon: "Layers",
    status: "Completed"
  },
  {
    year: "2025 - 2026",
    title: "Final Year Engineering",
    institution: "V.S.B Engineering College",
    description: "Achieved 8.15 CGPA, leading capstone software engineering projects and refining system design skills.",
    icon: "Award",
    status: "In Progress"
  },
  {
    year: "Present",
    title: "Open for Full Stack & AI Opportunities",
    institution: "Industry Ready",
    description: "Ready to contribute as a Software Developer / Java Full Stack Engineer in top tier technology organizations.",
    icon: "Sparkles",
    status: "Ready"
  }
];

export const LIVE_STATS = [
  { label: "Projects Completed", value: 10, suffix: "+", icon: "FolderCode", color: "#6c63ff" },
  { label: "Certifications", value: 5, suffix: "+", icon: "Award", color: "#00e5ff" },
  { label: "GitHub Repositories", value: 25, suffix: "+", icon: "GitBranch", color: "#8b5cf6" },
  { label: "Technologies Mastered", value: 15, suffix: "+", icon: "Cpu", color: "#3b82f6" },
  { label: "Coding Problems Solved", value: 200, suffix: "+", icon: "Code2", color: "#ffa116" },
  { label: "Academic CGPA", value: 8.15, suffix: "", icon: "GraduationCap", color: "#10b981", decimals: 2 }
];

export const FLOATING_TECH_STACK = [
  { name: "Java", icon: "Coffee", color: "#F89820" },
  { name: "Spring Boot", icon: "Leaf", color: "#6DB33F" },
  { name: "Python", icon: "Code2", color: "#3776AB" },
  { name: "MongoDB", icon: "Database", color: "#47A248" },
  { name: "Docker", icon: "Box", color: "#2496ED" },
  { name: "GitHub", icon: "GitBranch", color: "#FFFFFF" },
  { name: "TensorFlow", icon: "Cpu", color: "#FF6F00" }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      {
        name: "HTML5",
        icon: "Layout",
        level: 95,
        description: "Semantic markup, structural SEO, web accessibility (a11y) & cross-browser compatibility.",
        projectsUsedIn: ["Lead Qualification Agent", "Plant DocBot", "Multilingual Text Transformation"],
        learningJourney: "Mastered semantic elements, WAI-ARIA standards, and modern layout conventions.",
        relatedTech: ["CSS3", "JavaScript", "DOM API"],
        confidence: "Expert"
      },
      {
        name: "CSS3",
        icon: "Palette",
        level: 90,
        description: "Modern CSS Grid, Flexbox, custom design systems, keyframe animations & glassmorphism UI.",
        projectsUsedIn: ["Portfolio Website", "Lead Qualification Agent", "Plant DocBot"],
        learningJourney: "Engineered responsive dark mode systems, custom glassmorphism, and hardware-accelerated animations.",
        relatedTech: ["Tailwind CSS", "PostCSS", "Framer Motion"],
        confidence: "Expert"
      },
      {
        name: "JavaScript",
        icon: "Code",
        level: 88,
        description: "ES6+ syntax, Async/Await, Fetch API, closures, modular patterns & DOM manipulation.",
        projectsUsedIn: ["Lead Qualification Agent", "Plant DocBot", "Interactive Web Apps"],
        learningJourney: "Deepened knowledge in asynchronous programming, event loop mechanics, and dynamic UI rendering.",
        relatedTech: ["TypeScript", "React", "Next.js"],
        confidence: "Advanced"
      }
    ]
  },
  {
    category: "Backend",
    skills: [
      {
        name: "Java",
        icon: "Coffee",
        level: 92,
        description: "Object-Oriented Programming (OOP), Multithreading, Streams API, Collections & Exception Handling.",
        projectsUsedIn: ["Lead Qualification Agent", "Enterprise Java Microservices"],
        learningJourney: "Completed 5-Star HackerRank Java certification and rigorous academic coursework.",
        relatedTech: ["Spring Boot", "Maven", "JUnit", "Hibernate"],
        confidence: "Expert"
      },
      {
        name: "Spring Boot",
        icon: "Zap",
        level: 88,
        description: "RESTful API development, Spring Data JPA, Spring Security, Dependency Injection & Annotations.",
        projectsUsedIn: ["AI Lead Qualification Agent Backend"],
        learningJourney: "Built enterprise-ready microservice architecture with automated request routing and database persistence.",
        relatedTech: ["Java", "MongoDB", "MySQL", "REST API"],
        confidence: "Advanced"
      },
      {
        name: "Python",
        icon: "Terminal",
        level: 85,
        description: "Data analysis, machine learning pipelines, script automation & web framework integration.",
        projectsUsedIn: ["Plant DocBot", "Multilingual Text Transformation"],
        learningJourney: "Certified in Python for Data Science (NPTEL/IBM), building ML models and data manipulation scripts.",
        relatedTech: ["TensorFlow", "NumPy", "Pandas", "Flask"],
        confidence: "Advanced"
      }
    ]
  },
  {
    category: "Database",
    skills: [
      {
        name: "MongoDB",
        icon: "Database",
        level: 85,
        description: "NoSQL document modeling, BSON schema design, aggregation pipelines & Spring Data MongoDB.",
        projectsUsedIn: ["AI Lead Qualification Agent"],
        learningJourney: "Designed flexible JSON document models for high-throughput customer scoring persistence.",
        relatedTech: ["Spring Boot", "JSON", "Mongoose"],
        confidence: "Advanced"
      },
      {
        name: "MySQL",
        icon: "Server",
        level: 88,
        description: "Relational database design, Complex SQL queries, Indexing, Foreign Keys & Transactions.",
        projectsUsedIn: ["Plant DocBot", "Multilingual Text Transformation"],
        learningJourney: "Engineered normalized relational schemas with optimized indexing for query speed.",
        relatedTech: ["Spring Data JPA", "SQL", "JDBC"],
        confidence: "Advanced"
      }
    ]
  },
  {
    category: "AI & ML",
    skills: [
      {
        name: "TensorFlow",
        icon: "Cpu",
        level: 82,
        description: "Building, training & evaluating Convolutional Neural Networks for computer vision tasks.",
        projectsUsedIn: ["Plant DocBot"],
        learningJourney: "Trained neural models on 50,000+ plant leaf images during Infosys Springboard internship.",
        relatedTech: ["CNN", "Keras", "Python", "OpenCV"],
        confidence: "Advanced"
      },
      {
        name: "CNN",
        icon: "Eye",
        level: 84,
        description: "Convolutional, Pooling & Dense layers for image classification and spatial feature extraction.",
        projectsUsedIn: ["Plant DocBot"],
        learningJourney: "Implemented custom CNN architectures achieving high precision multi-crop disease classification.",
        relatedTech: ["TensorFlow", "Computer Vision", "Deep Learning"],
        confidence: "Advanced"
      },
      {
        name: "NLP",
        icon: "MessageSquare",
        level: 80,
        description: "Tokenization, lemmatization, dialect transformation & text sentiment extraction.",
        projectsUsedIn: ["Multilingual Text Transformation"],
        learningJourney: "Engineered novel dialect-preserving text conversion algorithms for regional linguistic nuances.",
        relatedTech: ["Python", "NLTK", "Transformers"],
        confidence: "Proficient"
      },
      {
        name: "Google Gemini API",
        icon: "Sparkles",
        level: 88,
        description: "Integrating Gemini LLM endpoints for prompt engineering, intent scoring & agentic automation.",
        projectsUsedIn: ["AI Lead Qualification Agent"],
        learningJourney: "Integrated Gemini 1.5/2.0 API in Java Spring Boot for real-time customer intent analysis.",
        relatedTech: ["REST APIs", "LLMs", "Java", "Prompt Engineering"],
        confidence: "Advanced"
      }
    ]
  },
  {
    category: "Tools & DevOps",
    skills: [
      {
        name: "Git",
        icon: "GitBranch",
        level: 90,
        description: "Version control, branching strategies, interactive rebase & merge conflict resolution.",
        projectsUsedIn: ["All Projects"],
        learningJourney: "Utilizing Git daily for repository management and clean commit histories.",
        relatedTech: ["GitHub", "Git CLI"],
        confidence: "Expert"
      },
      {
        name: "Docker",
        icon: "Box",
        level: 80,
        description: "Containerizing Java Spring Boot & Python applications, Dockerfiles & container isolation.",
        projectsUsedIn: ["Lead Qualification Deployment"],
        learningJourney: "Learned containerization to create consistent environment builds across dev and prod.",
        relatedTech: ["Linux", "DevOps", "Containers"],
        confidence: "Proficient"
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "lead-qualification-agent",
    title: "AI-Powered Lead Qualification Agent",
    subtitle: "Automated Enterprise Lead Scoring & Predictive Analytics",
    description: "AI-powered lead scoring platform that automatically analyzes customer information and predicts lead quality.",
    longDescription:
      "Engineered an enterprise-grade lead qualification solution using Java Spring Boot and Google Gemini API. The system ingests raw customer data, extracts key intent signals, computes lead health scores, and routes high-value prospects directly to sales teams in real-time.",
    problemStatement:
      "Enterprise sales teams waste up to 40% of their time manually evaluating unqualified leads due to lack of real-time intent processing and unstructured prospect communications.",
    solution:
      "Built an automated AI agent combining Java Spring Boot REST microservices with Google Gemini LLM API. The system parses inbound queries, extracts key buying intent indicators, and assigns a normalized 0-100 lead quality index stored instantly in MongoDB.",
    architectureWorkflow:
      "Inbound Request → Java Spring Boot Controller → Gemini API Intent Extractor → Intent Scoring Engine → MongoDB Document Store → Real-time Analytics Dashboard.",
    technologies: ["Java", "Spring Boot", "MongoDB", "Gemini API", "HTML", "CSS", "JavaScript"],
    features: [
      "Real-time customer intent analysis & predictive lead scoring",
      "Automated lead enrichment powered by Google Gemini API",
      "Interactive analytics dashboard with instant score distribution",
      "RESTful API integration with MongoDB document database"
    ],
    challenges: [
      "Handling rate limits and latency spikes from external LLM endpoints while keeping API responses under 300ms.",
      "Designing a robust fallback scoring heuristic in Spring Boot when API tokens or network calls experience transient timeouts."
    ],
    futureScope: [
      "Implement WebSocket live streaming for instant sales rep notifications.",
      "Add multi-modal attachment analysis to evaluate prospect PDF requests."
    ],
    image: "/images/project-lead.png",
    githubUrl: "https://github.com/YazhiniPrithika/AI-Lead-Qualification-Agent",
    demoUrl: "#",
    badge: "Featured AI Project",
    timeline: "2024 - 2025"
  },
  {
    id: "plant-docbot",
    title: "Plant DocBot",
    subtitle: "AI Plant Disease Diagnosis & Agricultural Assistance",
    description: "AI-powered plant disease diagnosis system using chatbot and image recognition.",
    longDescription:
      "Developed an intelligent agricultural diagnostic platform combining Convolutional Neural Networks (CNN) in TensorFlow with an interactive AI chatbot. Farmers can upload leaf photos for immediate disease detection and therapeutic recommendations.",
    problemStatement:
      "Crop disease outbreaks cause devastating economic losses for smallholder farmers due to delayed diagnosis and lack of localized botanical assistance.",
    solution:
      "Trained a deep Convolutional Neural Network (CNN) in TensorFlow on 50,000+ plant leaf images to classify crop pathologies with 94%+ accuracy, integrated into an interactive web interface with diagnostic guidance.",
    architectureWorkflow:
      "Leaf Image Upload → Python Flask Backend → Preprocessing & Resizing → TensorFlow CNN Inference → Disease Classification & Care Remedy Fetch → MySQL Log Save → Web UI Render.",
    technologies: ["Python", "TensorFlow", "CNN", "HTML", "CSS", "JavaScript", "MySQL"],
    features: [
      "Deep Learning CNN model trained on 50,000+ plant leaf images",
      "Instant disease classification with confidence metrics",
      "Interactive diagnostic chatbot providing custom care remedies",
      "Historical diagnosis logs and treatment tracker backed by MySQL"
    ],
    challenges: [
      "Mitigating overfitting across imbalanced plant pathology datasets.",
      "Optimizing model weight sizes for rapid edge inference."
    ],
    futureScope: [
      "Deploy model via TensorFlow Lite to enable offline mobile diagnosis.",
      "Integrate local weather API feeds to predict disease risk spikes."
    ],
    image: "/images/project-plant.png",
    githubUrl: "https://github.com/YazhiniPrithika/Plant-DocBot",
    demoUrl: "#",
    badge: "Infosys Internship Project",
    timeline: "2024"
  },
  {
    id: "text-transformation",
    title: "Intelligent Multilingual Text Transformation",
    subtitle: "Dialect-Preserving Translation & NLP Engine",
    description: "Language transformation platform preserving regional dialects while translating text.",
    longDescription:
      "Created a novel NLP transformation engine that accurately translates text across languages while preserving contextual nuances and regional dialects. Built with Python NLP libraries and custom transformer models.",
    problemStatement:
      "Standard translation services strip away regional dialect nuances and colloquial context, leading to robotic translations.",
    solution:
      "Engineered an NLP text transformation engine with custom tokenization matrix rules that preserve regional idioms and emotional tone during translation.",
    architectureWorkflow:
      "Raw Text Input → Tokenizer & Lemma Extractor → Dialect Mapping Matrix → Translation Transformer → Tone Verification → Side-by-side Output Render.",
    technologies: ["Python", "HTML", "CSS", "JavaScript", "NLP", "MySQL"],
    features: [
      "Dialect-aware translation matrix for regional nuances",
      "Real-time side-by-side text transformation preview",
      "Custom NLP processing pipeline for tokenization & sentiment retention",
      "Robust data persistence with optimized MySQL database queries"
    ],
    challenges: [
      "Preserving sentence structure while replacing colloquial dialect idioms.",
      "Efficient string tokenization for high-throughput batch requests."
    ],
    futureScope: [
      "Incorporate audio speech-to-text input with dialect synthesis.",
      "Expand linguistic dictionary matrices to support more regional Indian languages."
    ],
    image: "/images/project-nlp.png",
    githubUrl: "https://github.com/YazhiniPrithika/Multilingual-Text-Transformation",
    demoUrl: "#",
    badge: "NLP Innovation",
    timeline: "2024"
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Infosys Springboard",
    role: "AI/ML Intern",
    period: "2024",
    project: "Plant DocBot",
    description:
      "Gained hands-on industry experience building scalable AI solutions under mentorship. Engineered the core neural network diagnostic engine for Plant DocBot.",
    achievements: [
      "Built and deployed high-accuracy CNN model for multi-crop disease detection",
      "Designed clean full-stack web interface connecting frontend to Python ML backends",
      "Received commendation for exceptional problem-solving and clean code architecture"
    ],
    skills: ["Python", "TensorFlow", "CNN", "AI/ML Development", "MySQL", "Web Technologies"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Programming in Java",
    issuer: "NPTEL / Professional Credential",
    date: "2024",
    icon: "Coffee",
    color: "#6C63FF"
  },
  {
    title: "Python for Data Science",
    issuer: "NPTEL / IBM Credential",
    date: "2024",
    icon: "FileCode2",
    color: "#00E5FF"
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL / Industry Standard",
    date: "2024",
    icon: "Cloud",
    color: "#8B5CF6"
  },
  {
    title: "TechA Java Full Stack",
    issuer: "TechA / Professional Certification",
    date: "2024",
    icon: "Layers",
    color: "#3B82F6"
  },
  {
    title: "Cloud Computing Engineering",
    issuer: "Engineering Certification Board",
    date: "2024",
    icon: "Server",
    color: "#10B981"
  }
];

export const CODING_PROFILES = [
  {
    name: "GitHub",
    handle: "@YazhiniPrithika",
    stats: "25+ Repositories | Active Commits",
    url: "https://github.com/YazhiniPrithika",
    icon: "Github",
    color: "#FFFFFF",
    glowColor: "rgba(255, 255, 255, 0.2)"
  },
  {
    name: "LinkedIn",
    handle: "Yazhini Prithika K",
    stats: "500+ Connections | Professional Network",
    url: "https://linkedin.com/in/yazhini-prithika",
    icon: "Linkedin",
    color: "#0A66C2",
    glowColor: "rgba(10, 102, 194, 0.3)"
  },
  {
    name: "LeetCode",
    handle: "YazhiniPrithika",
    stats: "Problem Solver | DSA Mastery",
    url: "https://leetcode.com/YazhiniPrithika",
    icon: "Code2",
    color: "#FFA116",
    glowColor: "rgba(255, 161, 22, 0.3)"
  },
  {
    name: "HackerRank",
    handle: "YazhiniPrithika",
    stats: "5 Star Java & Problem Solving",
    url: "https://hackerrank.com/YazhiniPrithika",
    icon: "Award",
    color: "#2EC4B6",
    glowColor: "rgba(46, 196, 182, 0.3)"
  }
];

export const WHY_HIRE_ME = [
  {
    title: "Java & Spring Boot Core",
    description: "Strong OOP foundation, multithreading, REST microservices, and database persistence.",
    icon: "Coffee",
    color: "#6c63ff"
  },
  {
    title: "AI & Neural Networks",
    description: "Practical ML experience training TensorFlow CNN models and building Gemini LLM agents.",
    icon: "Cpu",
    color: "#00e5ff"
  },
  {
    title: "Clean Architecture",
    description: "Committed to SOLID principles, modular code organization, clear documentation, and unit tests.",
    icon: "Layers",
    color: "#8b5cf6"
  },
  {
    title: "Fast Learner & Adaptable",
    description: "Quick to pick up new frameworks, cloud tooling, and software engineering methodologies.",
    icon: "Zap",
    color: "#3b82f6"
  },
  {
    title: "Data Analytics & SQL",
    description: "Skilled in MongoDB document modeling, relational MySQL schema design, and query optimization.",
    icon: "Database",
    color: "#10b981"
  },
  {
    title: "CS & Business Systems",
    description: "Unique academic combination of technical software development and business operational insight.",
    icon: "GraduationCap",
    color: "#f59e0b"
  }
];

export const CHATBOT_KNOWLEDGE: Record<string, string> = {
  default:
    "Hi there! I am Ask Yazhini AI 🤖. You can ask me about Yazhini's background, technical skills, projects, internship, education, or contact details!",
  who:
    "Yazhini Prithika K is a Software Developer and AI Enthusiast pursuing B.Tech in Computer Science and Business Systems at V.S.B. Engineering College (8.15 CGPA). She specializes in Java, Spring Boot, Python, TensorFlow, and LLM integrations.",
  skills:
    "Yazhini's tech stack includes Java (92%), Spring Boot (88%), Python (85%), TensorFlow & CNN (84%), MongoDB & MySQL (88%), HTML/CSS/JavaScript (90%+), Git & Docker.",
  projects:
    "Key projects include: 1) AI Lead Qualification Agent (Spring Boot + Gemini API), 2) Plant DocBot (TensorFlow CNN + MySQL created during Infosys internship), and 3) Multilingual Text Transformation (Python NLP).",
  internship:
    "Yazhini worked as an AI/ML Intern at Infosys Springboard in 2024, building the core neural diagnostic model and web interface for Plant DocBot.",
  education:
    "B.Tech in Computer Science and Business Systems at V.S.B. Engineering College, Karur, Tamil Nadu (CGPA: 8.15 / 10.0).",
  certifications:
    "Certified in NPTEL Programming in Java, NPTEL/IBM Python for Data Science, Cloud Computing, and TechA Java Full Stack.",
  contact:
    "You can email Yazhini directly at yazhiniprithika.k@gmail.com or connect on LinkedIn (yazhini-prithika) and GitHub (YazhiniPrithika)."
};
