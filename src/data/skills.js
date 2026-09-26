export const skillCategories = [
  {
    id: "programming",
    title: "Programming",
    icon: "Code",
    emoji: "💻",
    description: "Core languages for systems, algorithms, and applications",
    skills: [
      { name: "Java", iconKey: "java", level: "Advanced", desc: "Object-oriented systems & DSA" },
      { name: "C++", iconKey: "cpp", level: "Advanced", desc: "Algorithms & competitive problem solving" },
      { name: "JavaScript", iconKey: "javascript", level: "Advanced", desc: "Full-stack web & asynchronous runtimes" },
      { name: "TypeScript", iconKey: "typescript", level: "Proficient", desc: "Type-safe interfaces & scalable backends" },
      { name: "Python", iconKey: "python", level: "Proficient", desc: "FastAPI, scripting & AI/ML pipelines" },
      { name: "C", iconKey: "c", level: "Foundational", desc: "Low-level memory & hardware concepts" },
      { name: "SQL", iconKey: "sql", level: "Proficient", desc: "Relational queries, indexing & schema design" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "Layers",
    emoji: "⚛️",
    description: "Responsive, accessible, and high-performance user interfaces",
    skills: [
      { name: "React.js", iconKey: "react", level: "Advanced", desc: "Component architecture & hooks" },
      { name: "Next.js", iconKey: "nextjs", level: "Proficient", desc: "SSR, SSG & full-stack routing" },
      { name: "Tailwind CSS", iconKey: "tailwind", level: "Advanced", desc: "Design systems & responsive layouts" },
      { name: "HTML5", iconKey: "html5", level: "Advanced", desc: "Semantic structure & web accessibility" },
      { name: "CSS3", iconKey: "css3", level: "Advanced", desc: "Animations, flexbox & grid systems" },
      { name: "Redux", iconKey: "redux", level: "Proficient", desc: "Centralized state management" },
      { name: "Responsive Web Development", iconKey: "responsive", level: "Advanced", desc: "Mobile-first & cross-device layouts" }
    ]
  },
  {
    id: "backend",
    title: "Backend",
    icon: "Server",
    emoji: "⚙️",
    description: "Scalable server architectures, APIs, and microservices",
    skills: [
      { name: "Node.js", iconKey: "nodejs", level: "Advanced", desc: "Event-driven asynchronous backend services" },
      { name: "Express.js", iconKey: "express", level: "Advanced", desc: "Robust REST APIs & middleware architecture" },
      { name: "FastAPI", iconKey: "fastapi", level: "Proficient", desc: "High-performance Python APIs & validation" },
      { name: "REST APIs", iconKey: "api", level: "Advanced", desc: "Resource modeling, versioning & caching" },
      { name: "WebSockets", iconKey: "websocket", level: "Proficient", desc: "Bidirectional real-time event streaming" },
      { name: "Authentication", iconKey: "shield", level: "Proficient", desc: "JWT, OAuth & session security" },
      { name: "Authorization", iconKey: "lock", level: "Proficient", desc: "Role-based access control (RBAC)" },
      { name: "API Architecture", iconKey: "network", level: "Proficient", desc: "Clean architecture & service boundaries" },
      { name: "Backend Services", iconKey: "services", level: "Proficient", desc: "Background jobs & decoupled architecture" }
    ]
  },
  {
    id: "databases",
    title: "Databases",
    icon: "Database",
    emoji: "🗄️",
    description: "Structured and unstructured data storage, caching, and schemas",
    skills: [
      { name: "PostgreSQL", iconKey: "postgresql", level: "Proficient", desc: "ACID transactions & relational schemas" },
      { name: "MongoDB", iconKey: "mongodb", level: "Proficient", desc: "Document modeling & aggregations" },
      { name: "Firebase", iconKey: "firebase", level: "Proficient", desc: "Realtime database & cloud storage" },
      { name: "SQL", iconKey: "sql", level: "Proficient", desc: "Complex queries, joins & optimizations" },
      { name: "Database Design", iconKey: "table", level: "Proficient", desc: "Normalization & entity-relationship modeling" },
      { name: "Data Modeling", iconKey: "diagram", level: "Proficient", desc: "Query-driven schema optimization" }
    ]
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    icon: "Brain",
    emoji: "🤖",
    description: "Practical intelligent features, LLM integration, and ML systems",
    skills: [
      { name: "Python", iconKey: "python", level: "Proficient", desc: "Data pipelines & AI integrations" },
      { name: "Machine Learning Fundamentals", iconKey: "brain", level: "Foundational", desc: "Supervised & unsupervised algorithms" },
      { name: "LLM APIs", iconKey: "sparkles", level: "Proficient", desc: "Prompt engineering, function calling & tools" },
      { name: "Generative AI", iconKey: "ai", level: "Proficient", desc: "Context generation & AI agent workflows" },
      { name: "AI Integration", iconKey: "cpu", level: "Proficient", desc: "Embedding AI into production web applications" },
      { name: "RAG Fundamentals", iconKey: "search", level: "Foundational", desc: "Retrieval-augmented generation & embeddings" },
      { name: "AI-powered Applications", iconKey: "robot", level: "Proficient", desc: "End-to-end intelligent developer tools" }
    ]
  },
  {
    id: "devops",
    title: "DevOps / Infrastructure",
    icon: "Cloud",
    emoji: "☁️",
    description: "Containerization, environment configuration, and cloud pipelines",
    skills: [
      { name: "Docker", iconKey: "docker", level: "Proficient", desc: "Containerized environments & multi-stage builds" },
      { name: "Linux", iconKey: "linux", level: "Proficient", desc: "CLI, shell scripting & server management" },
      { name: "Git", iconKey: "git", level: "Advanced", desc: "Branching strategies, rebasing & version control" },
      { name: "GitHub", iconKey: "github", level: "Advanced", desc: "Collaboration, actions & code review" },
      { name: "Vercel", iconKey: "vercel", level: "Proficient", desc: "Serverless deployments & edge networking" },
      { name: "Cloud Deployment", iconKey: "cloud", level: "Proficient", desc: "Production hosting & DNS management" },
      { name: "CI/CD Fundamentals", iconKey: "refresh", level: "Foundational", desc: "Automated test & build pipelines" },
      { name: "Environment Configuration", iconKey: "settings", level: "Proficient", desc: "Secret isolation & config 12-factor apps" }
    ]
  },
  {
    id: "computer-science",
    title: "Computer Science",
    icon: "Cpu",
    emoji: "🏗️",
    description: "Foundational engineering theory, algorithms, and distributed concepts",
    skills: [
      { name: "Data Structures & Algorithms", iconKey: "algo", level: "Advanced", desc: "Trees, graphs, dynamic programming & complexity" },
      { name: "Object-Oriented Programming", iconKey: "oop", level: "Advanced", desc: "Encapsulation, inheritance & SOLID principles" },
      { name: "Computer Networks", iconKey: "network", level: "Proficient", desc: "TCP/IP, HTTP/HTTPS, DNS & socket protocols" },
      { name: "Operating Systems", iconKey: "os", level: "Proficient", desc: "Concurrency, threads, memory & process scheduling" },
      { name: "DBMS", iconKey: "database", level: "Proficient", desc: "Indexing, transactions, concurrency & caching" },
      { name: "System Design", iconKey: "system", level: "Proficient", desc: "High-level component diagrams & scalability" },
      { name: "API Design", iconKey: "api", level: "Proficient", desc: "RESTful principles & error handling conventions" },
      { name: "Software Architecture", iconKey: "architecture", level: "Proficient", desc: "Modular layers & design patterns" },
      { name: "Networking Fundamentals", iconKey: "globe", level: "Proficient", desc: "Latency, bandwidth & protocol handshakes" }
    ]
  }
];
