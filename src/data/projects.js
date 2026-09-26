export const projects = [
  {
    id: "ai-code-reviewer",
    title: "AI-Powered Code Reviewer",
    category: "AI × Backend × Developer Tools",
    icon: "Brain",
    description: "An AI-assisted development tool that analyzes code, identifies potential issues, explains problems and provides improvement suggestions.",
    highlights: [
      "Performs static code inspection and sends token-optimized payloads to LLM APIs",
      "Categorizes issues into security, performance bottlenecks, syntax and stylistic standards",
      "Interactive diff view allowing developers to accept or reject recommended code patches",
      "Robust REST endpoints with rate limiting and response streaming for immediate feedback"
    ],
    stack: ["React", "FastAPI", "Node.js", "LLM API", "REST"],
    githubUrl: "https://github.com/imdebanjan",
    liveUrl: null,
    architecture: {
      client: "React UI with code editor & syntax highlighting",
      server: "FastAPI / Node.js orchestration proxy",
      aiService: "LLM API with structured schema validation",
      dataFlow: "Code Input → AST/Linter Analysis → Prompt Assembly → LLM Stream → Unified Review Diff"
    }
  },
  {
    id: "finance-tracker",
    title: "Finance Tracker",
    category: "Full Stack",
    icon: "Wallet",
    description: "A personal finance application for tracking income, expenses, categories and financial activity.",
    highlights: [
      "Comprehensive income and expense logging with customizable category tags",
      "Relational PostgreSQL schema with ACID compliance and indexed transaction queries",
      "Interactive data visualizations for monthly cash-flow, spending velocity and savings rates",
      "JWT-authenticated user sessions with secure cookie handling and input sanitization"
    ],
    stack: ["React", "Next.js", "TypeScript", "PostgreSQL", "Backend API"],
    githubUrl: "https://github.com/imdebanjan",
    liveUrl: null,
    architecture: {
      client: "Next.js / React with responsive dashboards and filters",
      server: "TypeScript REST API with route controllers & validation",
      database: "PostgreSQL with normalized transaction models",
      dataFlow: "Transaction Form → Input Validator → REST API → DB Transaction → Real-time Summary Update"
    }
  },
  {
    id: "collaborative-whiteboard",
    title: "Real-Time Collaborative Whiteboard",
    category: "Full Stack × Real-Time Systems",
    icon: "Users",
    description: "A collaborative academic/team whiteboard where multiple users can work together in real time, create pages and preserve their work.",
    highlights: [
      "Low-latency dual-directional canvas synchronization over WebSocket protocol",
      "Multi-user cursor broadcasting with room partitioning and state recovery",
      "Multi-page canvas management with persistence to prevent data loss across sessions",
      "Conflict-resilient stroke ordering with optimistic local drawing and broadcast verification"
    ],
    stack: ["React", "Node.js", "WebSockets", "Database"],
    githubUrl: "https://github.com/imdebanjan",
    liveUrl: null,
    architecture: {
      client: "HTML5 Canvas + React state synchronization engine",
      server: "Node.js WebSocket cluster with event room hubs",
      database: "Persistent stroke & room state store",
      dataFlow: "Pointer Movement → Local Canvas Render → WebSocket Broadcast → Room Clients Sync"
    }
  },
  {
    id: "internet-speed-diary",
    title: "Internet Speed Diary",
    category: "Backend × Data",
    icon: "Activity",
    description: "A system that periodically measures internet performance and visualizes ISP/network performance over time.",
    highlights: [
      "Automated periodic latency, jitter, download and upload telemetry logging",
      "FastAPI backend with background task execution and time-series aggregation",
      "Visual timeline displaying network degradation dips, peak hours and ISP reliability",
      "Exportable network diagnostics reports with percentile performance summaries"
    ],
    stack: ["React", "FastAPI", "Python", "Data Visualization"],
    githubUrl: "https://github.com/imdebanjan",
    liveUrl: null,
    architecture: {
      collector: "Python network probe measuring ping, throughput and jitter",
      server: "FastAPI time-series data endpoint with analytics cache",
      client: "React chart dashboard with time-window filtering",
      dataFlow: "Probe Benchmark → Telemetry Endpoint → Time-Series Store → Analytic Aggregator → Charts"
    }
  }
];
