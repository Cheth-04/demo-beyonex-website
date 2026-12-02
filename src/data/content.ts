export const services = [
  {
    slug: "automation",
    title: "Business Automation",
    cardTitle: "Business Automation",
    short: "Spend less time copying data and chasing routine updates.",
    benefit: "Connect the tools you already use so routine work moves forward with fewer manual steps.",
    problems: ["Staff enter the same information in several tools.", "Enquiries or approvals get stuck between teams."],
    useCases: ["Send website enquiries to a CRM and notify the right person.", "Turn incoming documents into records ready for review."],
    deliverables: ["Connected workflows, including decision and approval steps.", "Error alerts and a short guide for running and updating the workflow."],
    enquiryLabel: "Discuss automation",
    icon: "workflow",
  },
  {
    slug: "ai",
    title: "AI Solutions",
    cardTitle: "AI Solutions",
    short: "Answer common customer questions and make team knowledge easier to find.",
    benefit: "Give customers and staff quicker access to answers from material you approve, with a clear handoff when someone needs personal help.",
    problems: ["Support teams answer the same questions repeatedly.", "Staff have to search several documents for the right guidance."],
    useCases: ["Help customers find answers about products, policies or services.", "Let staff ask questions about approved guides and procedures."],
    deliverables: ["A website chatbot or internal assistant connected to approved material.", "Sample response tests and guidelines for human review and updates."],
    enquiryLabel: "Discuss an AI project",
    icon: "sparkles",
  },
  {
    slug: "websites",
    title: "Website Development",
    cardTitle: "Website Development",
    short: "Make it easy for visitors to understand your offer and get in touch.",
    benefit: "Help people choose a service, make an enquiry or book an appointment from any device.",
    problems: ["Visitors struggle to find the right service or contact option.", "An outdated site is difficult to use on a phone or update in-house."],
    useCases: ["Launch a business website with a clear enquiry path.", "Build a campaign landing page or an appointment request flow."],
    deliverables: ["Responsive pages and the agreed enquiry or booking flow.", "Accessibility checks, search metadata and a handover guide."],
    enquiryLabel: "Discuss a website project",
    icon: "panels",
  },
  {
    slug: "software",
    title: "Custom Software Development",
    cardTitle: "Custom Software",
    short: "Give your team one place to manage work, records and decisions.",
    benefit: "Build around the way your team works so it can spend less time reconciling records and more time acting on them.",
    problems: ["Different spreadsheets show different versions of the same information.", "Off-the-shelf software leaves important steps manual."],
    useCases: ["Build an inventory tracker or dashboard for daily operations.", "Give staff one place to update requests, tasks and approvals."],
    deliverables: ["A working application with agreed features and connections to existing systems.", "Tests for key workflows and documentation for future maintenance."],
    enquiryLabel: "Discuss a software project",
    icon: "code",
  },
  {
    slug: "infrastructure",
    title: "Cloud and Infrastructure",
    cardTitle: "Cloud & Infrastructure",
    short: "Make releases repeatable and spot hosting problems earlier.",
    benefit: "Simplify how your team deploys, monitors and maintains its applications.",
    problems: ["Releases depend on manual steps known to one person.", "Teams discover outages late or are unsure how to restore a backup."],
    useCases: ["Move an application to a repeatable deployment setup.", "Add health alerts and a backup and recovery plan."],
    deliverables: ["Hosting and deployment configured for the application.", "Monitoring, backup setup where needed, and an operating guide."],
    enquiryLabel: "Discuss infrastructure",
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
    short: "Get your applications online and spot problems early.",
    description: "A proposed service package for preparing applications for deployment, configuring infrastructure and planning ongoing maintenance.",
    features: ["Application deployment", "Infrastructure configuration", "Monitoring and maintenance"],
    icon: "cloud",
    visual: "infrastructure",
    status: "Under development",
  },
] as const;

export type ProjectScreenshot = {
  src: `/images/${string}`;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  focus: string;
  steps: readonly string[];
  technologies: readonly string[];
  visual: "flow" | "knowledge" | "signal" | "infrastructure";
  screenshots?: readonly ProjectScreenshot[];
  demoVideoUrl?: string;
  githubRepositoryUrl?: string;
  liveDemoUrl?: string;
  problemStatement?: string;
  solutionOverview?: string;
  implementationDetails?: readonly string[];
  verifiedResults?: readonly string[];
};

export const projects: readonly Project[] = [
  {
    slug: "enterprise-rag-knowledge-assistant",
    title: "Enterprise RAG Knowledge Assistant",
    category: "Applied AI",
    summary: "A demonstration of how staff could ask questions and find answers in a set of internal documents.",
    focus: "The design separates document indexing from question answering. A retrieval layer finds relevant passages, then passes them to a language model as context for a response.",
    steps: ["Index text passages with vector embeddings in Qdrant.", "Retrieve relevant passages for a question and supply them as context to an LLM.", "Expose the question-answering workflow through FastAPI and package the services for Docker."],
    technologies: ["FastAPI", "Qdrant", "Vector embeddings", "LLM integration", "Docker"],
    visual: "knowledge",
  },
  {
    slug: "ai-assisted-incident-response",
    title: "AI-Assisted Incident Response",
    category: "Operations",
    summary: "A demonstration of how teams could bring alerts and investigation notes together for faster review.",
    focus: "The design connects monitoring alerts to a triage workflow that gathers context for an operator. Operators retain control over any response to an incident.",
    steps: ["Observe Kubernetes services with Prometheus and Grafana.", "Route alert notifications through n8n and use Python for context collection.", "Present a triage summary for human review."],
    technologies: ["Python", "Kubernetes", "n8n", "Prometheus", "Grafana"],
    visual: "signal",
  },
  {
    slug: "intelligent-document-processing",
    title: "Intelligent Document Processing",
    category: "Automation",
    summary: "A demonstration of how teams could turn incoming documents into records ready to review.",
    focus: "The design moves extraction into background processing so document intake and review can proceed independently. Extracted fields follow a defined schema for downstream use.",
    steps: ["Receive a document through a FastAPI endpoint and queue the extraction job.", "Use structured LLM extraction to map content to expected fields.", "Validate the output and make it available for review."],
    technologies: ["Python", "FastAPI", "Structured LLM extraction", "Asynchronous processing"],
    visual: "flow",
  },
  {
    slug: "infrastructure-storage-engineering",
    title: "Infrastructure and Storage Engineering",
    category: "Infrastructure",
    summary: "An example of how to run containerised applications with shared storage and health monitoring.",
    focus: "The design looks at the boundaries between application containers, orchestration, persistent volumes and infrastructure monitoring.",
    steps: ["Package applications with Docker and define Kubernetes workloads.", "Plan persistent storage using Ceph and identify where applications depend on it.", "Monitor service and storage health and document operational dependencies."],
    technologies: ["Linux", "Docker", "Kubernetes", "Ceph", "Storage technologies", "Monitoring"],
    visual: "infrastructure",
  },
];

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
