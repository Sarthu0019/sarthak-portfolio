// config/portfolio.config.ts

export interface ProfileLink {
  platform: string;
  url: string;
  iconName: string;
  badge?: string;
}

export interface TrackExperience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface ResumeTrack {
  id: string;
  label: string;
  roleTitle: string;
  pdfUrl: string;
  summary: string;
  coreTech: string[];
  keyHighlights?: string[];
  experience?: TrackExperience[]; // <--- Required to resolve the build error
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  description: string;
  metrics: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  architectureHighlights: string[];
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  organization: string;
  type: "experience" | "education" | "certification";
  description: string;
  skills: string[];
}

export const PORTFOLIO_CONFIG = {
  developer: {
    name: "Sarthak Mushrif",
    title: "Software Engineer & Systems Architect",
    email: "sarthmu0019@gmail.com", 
    githubUsername: "Sarthu0019", 
    specialties: ["Database Systems", "Distributed Middleware", "Cloud Infrastructure", "Backend Java & SQL"],
    status: "Available for High-Impact Engineering Roles",
  },
  socials: [
    { platform: "GitHub", url: "https://github.com", iconName: "github", badge: "Live Repos" },
    { platform: "LinkedIn", url: "https://linkedin.com", iconName: "linkedin" },
    { platform: "Kaggle", url: "https://kaggle.com", iconName: "trophy" },
    { platform: "LeetCode", url: "https://leetcode.com", iconName: "code" },
    { platform: "Substack", url: "https://substack.com", iconName: "book" },
  ] as ProfileLink[],

  resumeTracks: [
    {
      id: "full-stack",
      label: "Full-Stack Software Engineering",
      roleTitle: "Full-Stack Software Engineer",
      pdfUrl: "/sarthak-portfolio/resumes/Sarthak_Mushrif_Software_Engineer.pdf",
      summary: "Production engineering background spanning distributed database middleware, microservices migration, reactive frontends, and high-volume financial data pipelines.",
      coreTech: ["Java", "Spring Boot", "PostgreSQL", "SQL Server", "Angular / RxJS", "Next.js", "TypeScript", "Kafka", "AWS", "Docker"],
      experience: [
        {
          role: "Software Engineer",
          company: "Binghamton University",
          period: "January 2025 – Present",
          bullets: [
            "Architected a distributed database proxy in Java and Netty to route queries across sharded PostgreSQL RDS instances, processing up to 12,000 TPS during peak loads.",
            "Developed a deterministic SQL parser using ANTLR4 to generate abstract syntax trees, enabling precise query routing without adding significant memory overhead.",
            "Mitigated 2PC participant lock risks by persisting coordinator state metadata in DynamoDB, enabling automated transaction rollbacks if the primary coordinator node crashed before the commit phase.",
            "Resolved Netty event loop thread exhaustion under high connection churn by isolating blocking database I/O into dedicated worker pools, dropping P99 query latency by 40%.",
            "Built an offline execution plan analyzer to parse slow query logs and recommend index modifications deterministically, intentionally avoiding automated DDL execution to prevent production table locks.",
            "Implemented Raft consensus to manage proxy node leader election, maintaining control plane availability during simulated AWS availability zone degradation."
          ]
        },
        {
          role: "Software Engineer - Investment Management",
          company: "Yardi Systems",
          period: "July 2022 – August 2023",
          bullets: [
            "Processed 2.5 million daily financial records by engineering fault-tolerant Java pipelines. Implementing idempotent synchronization logic increased data throughput by 65%.",
            "Architected single-page Angular dashboards with RxJS observables to replace legacy SSRS reporting, pulling real-time ledger telemetry from Java Spring Boot APIs.",
            "Resolved distributed deadlocks across several multi-terabyte SQL Server databases scaling to millions of rows. Refactored execution plans and restructured transaction isolation levels.",
            "Built custom Java health-check probes. This financial-domain integrity monitoring caught backend inconsistencies before production deployment and dropped system downtime by 20%."
          ]
        },
        {
          role: "Software Engineer",
          company: "Hubcity Software",
          period: "August 2021 – May 2022",
          bullets: [
            "Dismantled a legacy financial monolith using the Strangler Fig pattern, routing live traffic to isolated Spring Boot microservices with zero dropped sessions during the three-month cutover.",
            "Solved out-of-order transaction processing by binding Kafka topic partitions to specific client IDs, forcing strict chronological execution and isolating malformed payloads into Dead Letter Queues.",
            "Prevented catastrophic PostgreSQL connection starvation on AWS RDS during end-of-month reporting spikes by implementing PgBouncer and replacing heavy ORM joins with asynchronous materialized views.",
            "Built the Angular administrative portal from scratch using NgRx for strict state immutability, preventing client-side memory leaks while rendering grids of 50,000+ financial records through virtual scrolling.",
            "Replaced high-risk manual EC2 updates with a zero-downtime Jenkins CI/CD pipeline using immutable Docker artifacts and AWS target group swapping, establishing instantaneous one-click rollback capabilities during failed production cutovers."
          ]
        }
      ]
    },
    {
      id: "database-systems",
      label: "DB & Distributed Systems",
      roleTitle: "Database & Systems Engineer",
      pdfUrl: "public\resumes\Sarthak_Mushrif_Database_Systems.pdf",
      summary: "Specialized in distributed database middleware, query engine tuning, custom sharding proxies, and high-throughput transactional database administration.",
      coreTech: ["PostgreSQL", "IsoShard Proxy", "SQL Engine Tuning", "Java", "Distributed Consensus", "MongoDB", "C / xv6"],
      keyHighlights: [
        "Architected IsoShard Proxy, a distributed database proxy handling transparent SQL sharding and query routing.",
        "Optimized database indexing and execution plans across enterprise-scale relational database systems.",
        "Implemented low-level operating system memory management and concurrency primitives in xv6."
      ]
    },
    {
      id: "cloud-infra",
      label: "Cloud Architecture & AWS",
      roleTitle: "Cloud & Infrastructure Engineer",
      pdfUrl: "/sarthak-portfolio/resumes/Sarthak_Mushrif_Cloud_Architecture.pdf",
      summary: "Focused on designing highly available AWS cloud environments, automated deployment pipelines, containerized microservices, and infrastructure cost reduction.",
      coreTech: ["AWS (EC2, S3, RDS)", "Docker", "Terraform", "CI/CD Pipelines", "Distributed Tracing", "PostgreSQL"],
      keyHighlights: [
        "Architected scalable cloud environments leveraging AWS compute, storage, and database services.",
        "Containerized distributed backend services using Docker and configured continuous deployment pipelines.",
        "Monitored and maintained cloud asset utilization to preserve operational performance SLA metrics."
      ]
    }
  ] as ResumeTrack[],

  featuredProjects: [
    {
      id: "isoshard-proxy",
      title: "IsoShard Proxy",
      category: "Distributed Database Middleware",
      description: "A custom high-performance distributed database proxy framework designed to handle transparent SQL query routing, client connection pooling, and multi-node sharding execution across cloud nodes.",
      metrics: ["Sub-5ms Query Routing Latency", "10,000+ Concurrent Conns", "Zero Single Point of Failure"],
      techStack: ["Java", "PostgreSQL Engine", "Distributed Sharding", "TCP/IP Sockets", "Docker", "AWS"],
      githubUrl: "https://github.com",
      architectureHighlights: [
        "Transparent AST query parsing & routing",
        "Configurable multi-master sharding topologies",
        "Connection multiplexing & health-check heartbeat loops"
      ]
    },
    {
      id: "cloud-agents-orchestrator",
      title: "Distributed AI Agentic Pipeline",
      category: "AI Infrastructure & Workflows",
      description: "Autonomous multi-agent execution orchestrator built for parallel workflow processing, tool calling verification, and state synchronization across cloud microservices.",
      metrics: ["Parallel Workflow Orchestration", "Deterministic Tool Schema Validation", "Low-Latency Execution"],
      techStack: ["Python", "Kaggle AI Frameworks", "FastAPI", "Docker", "Redis", "AWS Lambda"],
      githubUrl: "https://github.com",
      architectureHighlights: [
        "Agentic tool selection & execution runtime",
        "Redis-backed transient state persistence",
        "Containerized microservice architecture on AWS"
      ]
    },
    {
      id: "relational-query-optimizer",
      title: "Relational Query Plan Optimizer",
      category: "Database Engineering",
      description: "Low-level query cost estimator and index selector engineered to analyze relational algebraic execution plans and accelerate high-cardinality SQL joins.",
      metrics: ["40%+ Execution Time Reduction", "Automated Index Recommendation", "ACID Compliance Enforcement"],
      techStack: ["Java", "PostgreSQL Internals", "T-SQL", "Relational Algebra", "JUnit"],
      githubUrl: "https://github.com",
      architectureHighlights: [
        "Cost-based optimization (CBO) tree evaluator",
        "Histogram-driven selectivity estimation engine",
        "Transaction isolation & lock table tracking"
      ]
    }
  ] as FeaturedProject[],

  milestones: [
    {
      id: "m-1",
      year: "2026",
      title: "Google x Kaggle AI Agents Certification",
      organization: "Google / Kaggle",
      type: "certification",
      description: "Completed intensive specialized program focused on autonomous agent design, multi-tool function calling, prompt chaining, and evaluation harnesses.",
      skills: ["AI Agents", "Python", "Tool Calling", "LLM Evaluation"]
    },
    {
      id: "m-2",
      year: "2026",
      title: "AWS Certified Solutions Architect Associate",
      organization: "Amazon Web Services",
      type: "certification",
      description: "Deep technical accreditation covering resilient multi-tier cloud architectures, VPC networking, security posture, and serverless infrastructure design.",
      skills: ["AWS", "VPC Networking", "IAM Security", "Cloud Architecture"]
    },
    {
      id: "m-3",
      year: "2025",
      title: "Master of Science in Computer Science",
      organization: "Binghamton University",
      type: "education",
      description: "Advanced graduate specialization in Database Systems, Operating System Design, Cloud Computing, and Distributed Algorithms.",
      skills: ["Database Internals", "Distributed Systems", "OS Kernel Concepts", "Algorithms"]
    },
    {
      id: "m-4",
      year: "2024 - Present",
      title: "Distributed Middleware & Systems Projects",
      organization: "Engineering Research & Lab",
      type: "experience",
      description: "Designed and prototyped IsoShard Proxy and custom high-throughput query execution layers, focusing on low-latency backend architectures.",
      skills: ["Java", "PostgreSQL", "C / C++", "Distributed Systems"]
    }
  ] as Milestone[]
};