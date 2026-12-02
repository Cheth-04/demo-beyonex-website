export const services = [
  {
    slug: "automation",
    title: "Business Automation",
    cardTitle: "Business Automation",
    short: "Remove manual work and connect the tools your business already uses.",
    benefit: "Give your team time back by connecting the systems they use every day. We design workflows around your existing approvals, handoffs and exceptions.",
    features: ["Workflow automation", "n8n integrations", "Python automation", "Lead management", "API integrations", "Document processing"],
    icon: "workflow",
  },
  {
    slug: "ai",
    title: "AI Solutions",
    cardTitle: "AI Solutions",
    short: "Build useful AI into the way your team finds information and gets work done.",
    benefit: "Make internal knowledge easier to find and repetitive tasks easier to review. We define where AI can help, what it can access and when a person should step in.",
    features: ["Custom AI chatbots", "RAG applications", "Document assistants", "AI-powered internal tools", "LLM integrations"],
    icon: "sparkles",
  },
  {
    slug: "websites",
    title: "Website Development",
    cardTitle: "Website Development",
    short: "Give customers a fast, clear and accessible way to reach your business.",
    benefit: "Turn online interest into enquiries or appointments with a website that explains what you do, works across devices and stays easy to maintain.",
    features: ["Business websites", "Landing pages", "Responsive websites", "Appointment and enquiry systems"],
    icon: "panels",
  },
  {
    slug: "software",
    title: "Custom Software Development",
    cardTitle: "Custom Software",
    short: "Replace spreadsheets and workarounds with software built around your operations.",
    benefit: "Bring scattered information into one place and make day-to-day work easier to track. We build around the decisions and workflows your team actually handles.",
    features: ["Business dashboards", "Internal management tools", "Backend APIs", "Inventory systems", "Custom business applications"],
    icon: "code",
  },
  {
    slug: "infrastructure",
    title: "Cloud and Infrastructure",
    cardTitle: "Cloud & Infrastructure",
    short: "Deploy with confidence and make applications easier to operate over time.",
    benefit: "Make releases repeatable and operational problems easier to spot. We configure hosting, monitoring and backups with ongoing maintenance in mind.",
    features: ["Linux server configuration", "Docker deployment", "Application hosting", "Kubernetes assistance", "Monitoring and alerting", "Storage and backup solutions"],
    icon: "cloud",
  },
] as const;

export const solutions = [
  {
    slug: "leadflow",
    name: "Beyonex LeadFlow",
    short: "Capture enquiries and keep every follow-up moving.",
    description: "A proposed workflow for collecting customer enquiries, routing them to the right person and tracking follow-ups from one place.",
    features: ["Enquiry capture and routing", "Team notifications", "Lead tracking and follow-up reminders"],
    icon: "workflow",
    visual: "flow",
    status: "Under development",
  },
  {
    slug: "assist",
    name: "Beyonex Assist",
    short: "Make your business knowledge easier to find.",
    description: "A proposed AI assistant for answering questions from approved business knowledge and helping website visitors find relevant information.",
    features: ["Internal knowledge assistant", "Website chatbot", "Answers grounded in approved material"],
    icon: "sparkles",
    visual: "knowledge",
    status: "Under development",
  },
  {
    slug: "deploy",
    name: "Beyonex Deploy",
    short: "Put your applications online and keep them observable.",
    description: "A proposed service package for preparing applications for deployment, configuring infrastructure and planning ongoing maintenance.",
    features: ["Application deployment", "Infrastructure configuration", "Monitoring and maintenance"],
    icon: "cloud",
    visual: "infrastructure",
    status: "Under development",
  },
] as const;

export const projects = [
  {
    slug: "enterprise-rag-knowledge-assistant",
    title: "Enterprise RAG Knowledge Assistant",
    category: "Applied AI",
    summary: "A retrieval-augmented architecture for answering questions from a defined collection of internal documents.",
    focus: "The design separates document indexing from question answering. A retrieval layer finds relevant passages, then passes them to a language model as context for a response.",
    steps: ["Index text passages with vector embeddings in Qdrant.", "Retrieve relevant passages for a question and supply them as context to an LLM.", "Expose the question-answering workflow through FastAPI and package the services for Docker."],
    technologies: ["FastAPI", "Qdrant", "Vector embeddings", "LLM integration", "Docker"],
    visual: "knowledge",
  },
  {
    slug: "ai-assisted-incident-response",
    title: "AI-Assisted Incident Response",
    category: "Operations",
    summary: "An alert triage concept that brings monitoring signals and operator review into the same workflow.",
    focus: "The design connects monitoring alerts to a triage workflow that gathers context for an operator. Operators retain control over any response to an incident.",
    steps: ["Observe Kubernetes services with Prometheus and Grafana.", "Route alert notifications through n8n and use Python for context collection.", "Present a triage summary for human review."],
    technologies: ["Python", "Kubernetes", "n8n", "Prometheus", "Grafana"],
    visual: "signal",
  },
  {
    slug: "intelligent-document-processing",
    title: "Intelligent Document Processing",
    category: "Automation",
    summary: "An asynchronous pipeline design for turning unstructured documents into reviewable, structured information.",
    focus: "The design moves extraction into background processing so document intake and review can proceed independently. Extracted fields follow a defined schema for downstream use.",
    steps: ["Receive a document through a FastAPI endpoint and queue the extraction job.", "Use structured LLM extraction to map content to expected fields.", "Validate the output and make it available for review."],
    technologies: ["Python", "FastAPI", "Structured LLM extraction", "Asynchronous processing"],
    visual: "flow",
  },
  {
    slug: "infrastructure-storage-engineering",
    title: "Infrastructure and Storage Engineering",
    category: "Infrastructure",
    summary: "A reference architecture for containerised applications with distributed storage and monitoring.",
    focus: "The design looks at the boundaries between application containers, orchestration, persistent volumes and infrastructure monitoring.",
    steps: ["Package applications with Docker and define Kubernetes workloads.", "Plan persistent storage using Ceph and identify where applications depend on it.", "Monitor service and storage health and document operational dependencies."],
    technologies: ["Linux", "Docker", "Kubernetes", "Ceph", "Storage technologies", "Monitoring"],
    visual: "infrastructure",
  },
] as const;

export const process = [
  { title: "Discovery", detail: "Understand the problem, the people involved and what a good result looks like." },
  { title: "Planning", detail: "Agree on scope, milestones and the simplest technical approach that fits." },
  { title: "Development", detail: "Build in small increments and share progress as the work takes shape." },
  { title: "Testing", detail: "Check key workflows, edge cases and handover requirements." },
  { title: "Deployment", detail: "Release the solution with clear configuration and operating instructions." },
  { title: "Support", detail: "Agree on a handover and the maintenance or support the project needs." },
];

export const principles = [
  { title: "Business-first engineering", detail: "Start with the workflow, constraints and decisions your team needs to make. Let those guide the technical choices.", icon: "target" },
  { title: "Reliability and maintainability", detail: "Build with clear interfaces, sensible defaults and documentation so your team can operate and extend the work.", icon: "shield" },
  { title: "Transparent communication", detail: "Make scope, progress and trade-offs clear from discovery through deployment.", icon: "messages" },
  { title: "Responsible AI integration", detail: "Use AI where it serves a clear purpose, with attention to data access, output quality and human review.", icon: "sparkles" },
] as const;

export type Service = (typeof services)[number];
export type Solution = (typeof solutions)[number];
export type Project = (typeof projects)[number];
