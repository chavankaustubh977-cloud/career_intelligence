export interface SkillRequirement {
  name: string;
  current: number;
  required: number;
  category: 'Core' | 'Technical' | 'Systems' | 'Domain';
  priority: 'High' | 'Medium' | 'Foundational';
}

export interface CareerProfile {
  slug: string;
  title: string;
  category: 'Data & AI' | 'Engineering' | 'Security & Cloud' | 'Strategy';
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  salaryRange: string;
  growthRate: string;
  demandLevel: 'Very High' | 'High' | 'Growing';
  readinessMatch: number;
  essentialSkills: string[];
  missingSkills: string[];
  dayInLife: string[];
  skillBreakdown: SkillRequirement[];
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
  skills: string[];
  resources: { title: string; type: 'Course' | 'Project' | 'Reading' }[];
  completedDefault: boolean;
}

export interface OpportunityItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: 'Internship' | 'Fellowship' | 'Entry-Level';
  track: 'Data & AI' | 'Engineering' | 'Security & Cloud' | 'Strategy';
  matchScore: number;
  stipendOrSalary: string;
  deadline: string;
  skills: string[];
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  universityOrCompany: string;
  avatar: string;
  outcomeMetric: string;
}

export const PHOTOS = {
  heroCollaboration:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85',
  dataScientist:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  aimlEngineer:
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
  softwareDeveloper:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  cybersecurity:
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
  cloudEngineer:
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  businessAnalyst:
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
  studentsWorkshop:
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  mentorGuidance:
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80',
  officeSeminar:
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
  interviewPrep:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
  pairProgramming:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
  avatar1:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  avatar2:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  avatar3:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  avatar4:
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
};

export const CAREERS: CareerProfile[] = [
  {
    slug: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    category: 'Data & AI',
    tagline: 'Design, train, and deploy production intelligence systems.',
    description:
      'Bridge applied research and scalable software engineering to bring predictive models and intelligent workflows into real products.',
    image: PHOTOS.aimlEngineer,
    imageAlt: 'Engineers collaborating around laptops on machine learning architecture',
    salaryRange: '$118,000 – $168,000',
    growthRate: '+26% by 2032',
    demandLevel: 'Very High',
    readinessMatch: 78,
    essentialSkills: ['Python', 'PyTorch', 'Linear Algebra', 'MLOps', 'Model Evaluation'],
    missingSkills: ['Distributed Training', 'Docker & Kubernetes', 'Feature Stores'],
    featuredSpan: 'wide',
    dayInLife: [
      'Evaluate model drift and latency budgets across production inference pipelines.',
      'Partner with product engineers to design human-in-the-loop feedback systems.',
      'Run controlled experiments comparing baseline heuristics with fine-tuned architectures.',
    ],
    skillBreakdown: [
      { name: 'Python & Scripting', current: 86, required: 90, category: 'Core', priority: 'Foundational' },
      { name: 'Statistics & Math', current: 74, required: 85, category: 'Core', priority: 'High' },
      { name: 'ML Frameworks', current: 68, required: 85, category: 'Technical', priority: 'High' },
      { name: 'Data Pipelines', current: 72, required: 80, category: 'Systems', priority: 'Medium' },
      { name: 'Cloud Deployment', current: 52, required: 78, category: 'Systems', priority: 'High' },
      { name: 'Experiment Design', current: 79, required: 82, category: 'Domain', priority: 'Medium' },
    ],
  },
  {
    slug: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data & AI',
    tagline: 'Turn messy behavioral and operational data into clear strategy.',
    description:
      'Uncover causal patterns, run rigorous experiments, and translate statistical evidence into confident executive and product decisions.',
    image: PHOTOS.dataScientist,
    imageAlt: 'Data analytics dashboard showing structured visualizations and KPIs',
    salaryRange: '$105,000 – $152,000',
    growthRate: '+22% by 2032',
    demandLevel: 'Very High',
    readinessMatch: 84,
    essentialSkills: ['SQL', 'Python / R', 'Experimentation', 'Statistical Inference', 'Storytelling'],
    missingSkills: ['Causal Inference', 'Spark / BigQuery'],
    featuredSpan: 'standard',
    dayInLife: [
      'Design A/B tests with product teams and verify statistical power before launch.',
      'Build cohort retention models and surface leading indicators of user success.',
      'Present clear written memos backed by reproducible notebooks and dashboards.',
    ],
    skillBreakdown: [
      { name: 'SQL & Warehousing', current: 88, required: 90, category: 'Core', priority: 'Foundational' },
      { name: 'Statistical Modeling', current: 76, required: 88, category: 'Core', priority: 'High' },
      { name: 'Python / Pandas', current: 84, required: 85, category: 'Technical', priority: 'Foundational' },
      { name: 'Data Visualization', current: 82, required: 80, category: 'Domain', priority: 'Medium' },
      { name: 'Causal Inference', current: 56, required: 78, category: 'Technical', priority: 'High' },
      { name: 'Stakeholder Comms', current: 80, required: 85, category: 'Domain', priority: 'Medium' },
    ],
  },
  {
    slug: 'software-developer',
    title: 'Software Developer',
    category: 'Engineering',
    tagline: 'Architect resilient web platforms, APIs, and user experiences.',
    description:
      'Craft maintainable software systems from database schemas to accessible interfaces that millions rely on every day.',
    image: PHOTOS.softwareDeveloper,
    imageAlt: 'Software developer coding on laptop at a clean modern desk',
    salaryRange: '$98,000 – $148,000',
    growthRate: '+17% by 2032',
    demandLevel: 'Very High',
    readinessMatch: 88,
    essentialSkills: ['TypeScript', 'React', 'System Design', 'APIs & Databases', 'Testing'],
    missingSkills: ['Distributed Caching', 'Observability'],
    featuredSpan: 'standard',
    dayInLife: [
      'Collaborate in code reviews to keep architecture clean, modular, and well-tested.',
      'Ship end-to-end features spanning database migrations, REST/GraphQL APIs, and UI.',
      'Profile performance bottlenecks and improve accessibility across core flows.',
    ],
    skillBreakdown: [
      { name: 'TypeScript / JS', current: 90, required: 90, category: 'Core', priority: 'Foundational' },
      { name: 'Frontend Architecture', current: 86, required: 85, category: 'Technical', priority: 'Medium' },
      { name: 'Backend & APIs', current: 78, required: 84, category: 'Systems', priority: 'High' },
      { name: 'Testing & CI/CD', current: 72, required: 82, category: 'Systems', priority: 'High' },
      { name: 'System Design', current: 66, required: 80, category: 'Technical', priority: 'High' },
      { name: 'Product Thinking', current: 84, required: 80, category: 'Domain', priority: 'Medium' },
    ],
  },
  {
    slug: 'cybersecurity-specialist',
    title: 'Cybersecurity Specialist',
    category: 'Security & Cloud',
    tagline: 'Protect critical infrastructure, identities, and customer trust.',
    description:
      'Anticipate threats, harden cloud and application surfaces, and lead incident readiness across modern engineering organizations.',
    image: PHOTOS.cybersecurity,
    imageAlt: 'Cybersecurity specialist monitoring digital infrastructure and network health',
    salaryRange: '$104,000 – $155,000',
    growthRate: '+32% by 2032',
    demandLevel: 'Very High',
    readinessMatch: 64,
    essentialSkills: ['Network Security', 'IAM', 'Threat Modeling', 'SIEM', 'AppSec'],
    missingSkills: ['Cloud IAM Auditing', 'Zero-Trust Architecture', 'Incident Forensics'],
    featuredSpan: 'standard',
    dayInLife: [
      'Conduct threat modeling reviews with engineering teams before major releases.',
      'Triage anomalous access alerts and automate response playbooks.',
      'Audit cloud identity policies and enforce least-privilege guardrails.',
    ],
    skillBreakdown: [
      { name: 'Networking Fundamentals', current: 72, required: 88, category: 'Core', priority: 'High' },
      { name: 'Linux & OS Internals', current: 68, required: 84, category: 'Core', priority: 'High' },
      { name: 'Application Security', current: 60, required: 82, category: 'Technical', priority: 'High' },
      { name: 'Cloud IAM & Policy', current: 54, required: 85, category: 'Systems', priority: 'High' },
      { name: 'Incident Response', current: 58, required: 80, category: 'Domain', priority: 'Medium' },
      { name: 'Compliance & Risk', current: 70, required: 76, category: 'Domain', priority: 'Medium' },
    ],
  },
  {
    slug: 'cloud-engineer',
    title: 'Cloud Engineer',
    category: 'Security & Cloud',
    tagline: 'Build automated, fault-tolerant infrastructure at global scale.',
    description:
      'Design infrastructure-as-code, container orchestration, and observability platforms that empower engineering teams to ship reliably.',
    image: PHOTOS.cloudEngineer,
    imageAlt: 'Modern server racks inside an enterprise cloud data center',
    salaryRange: '$110,000 – $160,000',
    growthRate: '+24% by 2032',
    demandLevel: 'High',
    readinessMatch: 71,
    essentialSkills: ['AWS / GCP', 'Terraform', 'Kubernetes', 'Linux', 'Observability'],
    missingSkills: ['Multi-Region Failover', 'Service Mesh'],
    featuredSpan: 'wide',
    dayInLife: [
      'Maintain Terraform modules for reproducible multi-environment infrastructure.',
      'Optimize Kubernetes cluster autoscaling and reduce cloud spend without losing reliability.',
      'Build SLO dashboards and automated alerting for core platform services.',
    ],
    skillBreakdown: [
      { name: 'Linux & Containers', current: 78, required: 88, category: 'Core', priority: 'Foundational' },
      { name: 'Infrastructure as Code', current: 65, required: 86, category: 'Technical', priority: 'High' },
      { name: 'Kubernetes', current: 58, required: 82, category: 'Systems', priority: 'High' },
      { name: 'Cloud Networking', current: 70, required: 84, category: 'Systems', priority: 'High' },
      { name: 'CI/CD Automation', current: 79, required: 84, category: 'Technical', priority: 'Medium' },
      { name: 'Reliability & SLOs', current: 74, required: 80, category: 'Domain', priority: 'Medium' },
    ],
  },
  {
    slug: 'business-analyst',
    title: 'Business Analyst',
    category: 'Strategy',
    tagline: 'Connect market insight, financial rigor, and product execution.',
    description:
      'Translate ambiguous business questions into structured analyses, operational KPIs, and clear cross-functional roadmaps.',
    image: PHOTOS.businessAnalyst,
    imageAlt: 'Business analysts reviewing metrics and strategy in a bright conference room',
    salaryRange: '$84,000 – $124,000',
    growthRate: '+14% by 2032',
    demandLevel: 'High',
    readinessMatch: 89,
    essentialSkills: ['SQL', 'Financial Modeling', 'BI Dashboards', 'Process Mapping', 'Communication'],
    missingSkills: ['Predictive Forecasting'],
    featuredSpan: 'standard',
    dayInLife: [
      'Audit operational funnels to pinpoint conversion friction and cost levers.',
      'Align product, finance, and operations leadership around quarterly KPI targets.',
      'Author clear requirements specifications and executive decision briefs.',
    ],
    skillBreakdown: [
      { name: 'SQL & Reporting', current: 86, required: 85, category: 'Core', priority: 'Foundational' },
      { name: 'Excel & Modeling', current: 90, required: 88, category: 'Core', priority: 'Foundational' },
      { name: 'BI Tools (Tableau/Looker)', current: 82, required: 84, category: 'Technical', priority: 'Medium' },
      { name: 'Process Design', current: 85, required: 82, category: 'Domain', priority: 'Medium' },
      { name: 'Forecasting', current: 64, required: 78, category: 'Technical', priority: 'High' },
      { name: 'Executive Storytelling', current: 88, required: 86, category: 'Domain', priority: 'Medium' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover Yourself',
    subtitle: 'Strengths, work style & values',
    description:
      'Map your academic background, projects, and natural problem-solving preferences beyond generic personality quizzes.',
    outcome: 'Verified Personal Profile',
    image: PHOTOS.studentsWorkshop,
    imageAlt: 'University students discussing ideas together in a workshop',
  },
  {
    number: '02',
    title: 'Analyze Your Skills',
    subtitle: 'Evidence-backed gap mapping',
    description:
      'Benchmark your current capabilities against live industry expectations from real hiring rubrics and technical benchmarks.',
    outcome: 'Skill Readiness Matrix',
    image: PHOTOS.pairProgramming,
    imageAlt: 'Two developers reviewing code and technical skills together',
  },
  {
    number: '03',
    title: 'Find Your Direction',
    subtitle: 'Curated role alignment',
    description:
      'Compare high-fit career tracks side by side—compensation outlook, daily workflow, and realistic transition effort.',
    outcome: 'Shortlisted Target Roles',
    image: PHOTOS.interviewPrep,
    imageAlt: 'Young professionals preparing and planning in a collaborative meeting',
  },
  {
    number: '04',
    title: 'Build Your Roadmap',
    subtitle: 'Structured weekly milestones',
    description:
      'Follow a sequenced roadmap of core concepts, portfolio projects, and internship preparation tailored to your target role.',
    outcome: 'Actionable 16-Week Plan',
    image: PHOTOS.officeSeminar,
    imageAlt: 'Students and mentors collaborating in a modern learning studio',
  },
];

export const AIML_ROADMAP: RoadmapStage[] = [
  {
    id: 'python-programming',
    stageNumber: 1,
    title: 'Python Programming',
    duration: 'Weeks 1–2',
    summary:
      'Master idiomatic Python, data structures, virtual environments, typing, and clean modular code patterns used in production ML.',
    deliverable: 'CLI data ingestion & validation utility with pytest coverage',
    skills: ['Python 3.12', 'Data Structures', 'pytest', 'Git Workflows'],
    resources: [
      { title: 'Fluent Python Engineering Patterns', type: 'Reading' },
      { title: 'Modular Data Pipeline CLI', type: 'Project' },
    ],
    completedDefault: true,
  },
  {
    id: 'math-statistics',
    stageNumber: 2,
    title: 'Mathematics and Statistics',
    duration: 'Weeks 3–4',
    summary:
      'Build intuition for linear algebra, matrix calculus, probability distributions, hypothesis testing, and optimization.',
    deliverable: 'From-scratch gradient descent & A/B significance notebook',
    skills: ['Linear Algebra', 'Probability', 'Hypothesis Testing', 'Calculus'],
    resources: [
      { title: 'Essence of Linear Algebra & Optimization', type: 'Course' },
      { title: 'Statistical Power & Experiment Lab', type: 'Project' },
    ],
    completedDefault: true,
  },
  {
    id: 'data-analysis',
    stageNumber: 3,
    title: 'Data Analysis',
    duration: 'Weeks 5–6',
    summary:
      'Clean, join, and explore multi-million-row datasets using SQL, Pandas, Polars, and clear exploratory storytelling.',
    deliverable: 'Exploratory cohort & feature engineering report',
    skills: ['Pandas / Polars', 'Advanced SQL', 'Feature Engineering', 'EDA'],
    resources: [
      { title: 'Analytical SQL for Product Telemetry', type: 'Course' },
      { title: 'Cohort Churn Diagnostic Study', type: 'Project' },
    ],
    completedDefault: true,
  },
  {
    id: 'machine-learning',
    stageNumber: 4,
    title: 'Machine Learning',
    duration: 'Weeks 7–9',
    summary:
      'Train, tune, and rigorously evaluate supervised and unsupervised models with scikit-learn, XGBoost, and cross-validation.',
    deliverable: 'Calibrated credit-risk or demand forecasting model',
    skills: ['Scikit-Learn', 'XGBoost', 'Cross-Validation', 'Error Analysis'],
    resources: [
      { title: 'Applied Supervised Learning & Validation', type: 'Course' },
      { title: 'End-to-End Tabular Predictor', type: 'Project' },
    ],
    completedDefault: false,
  },
  {
    id: 'deep-learning',
    stageNumber: 5,
    title: 'Deep Learning',
    duration: 'Weeks 10–12',
    summary:
      'Understand neural architectures, attention mechanisms, fine-tuning pretrained transformers, and GPU training loops in PyTorch.',
    deliverable: 'Fine-tuned domain classifier with quantized inference',
    skills: ['PyTorch', 'Transformers', 'Fine-Tuning', 'Evaluation Harnesses'],
    resources: [
      { title: 'PyTorch Deep Learning Foundations', type: 'Course' },
      { title: 'Domain Document Retrieval & Ranking', type: 'Project' },
    ],
    completedDefault: false,
  },
  {
    id: 'real-world-projects',
    stageNumber: 6,
    title: 'Real-world Projects',
    duration: 'Weeks 13–14',
    summary:
      'Package models behind FastAPI services, containerize with Docker, add monitoring, and write clear architectural case studies.',
    deliverable: 'Deployed ML service with latency & drift telemetry',
    skills: ['FastAPI', 'Docker', 'Model Serving', 'Observability'],
    resources: [
      { title: 'Production ML Systems Checklist', type: 'Reading' },
      { title: 'Live Inference Service Capstone', type: 'Project' },
    ],
    completedDefault: false,
  },
  {
    id: 'internship-preparation',
    stageNumber: 7,
    title: 'Internship Preparation',
    duration: 'Weeks 15–16',
    summary:
      'Refine your technical portfolio, run mock ML system design interviews, and tailor applications to target engineering teams.',
    deliverable: 'Portfolio case studies & 4 completed mock interviews',
    skills: ['ML System Design', 'Portfolio Storytelling', 'Technical Interviews'],
    resources: [
      { title: 'ML System Design Interview Playbook', type: 'Reading' },
      { title: 'Peer & Mentor Mock Review', type: 'Course' },
    ],
    completedDefault: false,
  },
];

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-1',
    role: 'Machine Learning Engineering Intern',
    company: 'Northstar Systems',
    location: 'San Francisco, CA (Hybrid)',
    type: 'Internship',
    track: 'Data & AI',
    matchScore: 86,
    stipendOrSalary: '$48 / hr',
    deadline: 'Closes Jan 24',
    skills: ['Python', 'PyTorch', 'SQL', 'Evaluation'],
    image: PHOTOS.aimlEngineer,
    description:
      'Join the applied intelligence group building ranking and retrieval models used across enterprise knowledge workspaces.',
  },
  {
    id: 'opp-2',
    role: 'Product Data Science Fellow',
    company: 'Meridian Financial',
    location: 'New York, NY',
    type: 'Fellowship',
    track: 'Data & AI',
    matchScore: 91,
    stipendOrSalary: '$8,500 / mo',
    deadline: 'Closes Feb 05',
    skills: ['SQL', 'Experimentation', 'Python', 'Looker'],
    image: PHOTOS.dataScientist,
    description:
      'Partner with product managers on experimentation design, onboarding funnel telemetry, and retention modeling.',
  },
  {
    id: 'opp-3',
    role: 'Frontend Software Engineer Intern',
    company: 'Latticework Studio',
    location: 'Remote (US / Canada)',
    type: 'Internship',
    track: 'Engineering',
    matchScore: 93,
    stipendOrSalary: '$44 / hr',
    deadline: 'Closes Jan 30',
    skills: ['TypeScript', 'React', 'Accessibility', 'REST APIs'],
    image: PHOTOS.softwareDeveloper,
    description:
      'Build accessible, high-craft collaborative canvas tools with a senior design engineering team.',
  },
  {
    id: 'opp-4',
    role: 'Cloud Reliability Associate',
    company: 'Clearview Infrastructure',
    location: 'Seattle, WA (Hybrid)',
    type: 'Entry-Level',
    track: 'Security & Cloud',
    matchScore: 76,
    stipendOrSalary: '$112,000 / yr',
    deadline: 'Rolling Review',
    skills: ['Terraform', 'Kubernetes', 'Linux', 'AWS'],
    image: PHOTOS.cloudEngineer,
    description:
      'Automate multi-region deployment pipelines and strengthen service observability across core platform workloads.',
  },
  {
    id: 'opp-5',
    role: 'Security Operations Analyst Intern',
    company: 'Vanguard Trust Labs',
    location: 'Boston, MA',
    type: 'Internship',
    track: 'Security & Cloud',
    matchScore: 72,
    stipendOrSalary: '$42 / hr',
    deadline: 'Closes Feb 12',
    skills: ['IAM', 'Threat Modeling', 'Networking', 'Python'],
    image: PHOTOS.cybersecurity,
    description:
      'Assist security engineers with cloud posture audits, threat triage, and automated compliance reporting.',
  },
  {
    id: 'opp-6',
    role: 'Strategy & Operations Analyst',
    company: 'Harborline Advisory',
    location: 'Chicago, IL',
    type: 'Entry-Level',
    track: 'Strategy',
    matchScore: 90,
    stipendOrSalary: '$92,000 / yr',
    deadline: 'Closes Feb 18',
    skills: ['SQL', 'Financial Modeling', 'Tableau', 'Communication'],
    image: PHOTOS.businessAnalyst,
    description:
      'Support executive decision-making through operational modeling, pricing analysis, and market research.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Instead of guessing what courses to take next, I saw the exact three cloud and MLOps gaps holding back my applications. Six weeks later, I landed two summer engineering interviews.',
    name: 'Maya Lin',
    role: 'Incoming ML Engineer Intern',
    universityOrCompany: 'UC Berkeley · Class of 2026',
    avatar: PHOTOS.avatar1,
    outcomeMetric: 'Readiness 61% → 86%',
  },
  {
    id: 't2',
    quote:
      'The skill gap breakdown felt like sitting down with a candid hiring manager. Every milestone on my roadmap translated directly into a portfolio project recruiters actually asked about.',
    name: 'Daniel Okafor',
    role: 'Associate Software Developer',
    universityOrCompany: 'Georgia Tech · Class of 2025',
    avatar: PHOTOS.avatar2,
    outcomeMetric: '3 Offers in 8 Weeks',
  },
  {
    id: 't3',
    quote:
      'I switched from general business coursework to Product Data Science after comparing daily workflows and salary trajectories side by side. Having a structured plan removed all the noise.',
    name: 'Sofia Alvarez',
    role: 'Product Data Analyst',
    universityOrCompany: 'University of Michigan · Class of 2025',
    avatar: PHOTOS.avatar3,
    outcomeMetric: '16-Week Plan Completed',
  },
];

export const DASHBOARD_RADAR_DATA = [
  { dimension: 'Programming', current: 84, target: 90 },
  { dimension: 'Statistics', current: 74, target: 85 },
  { dimension: 'System Design', current: 62, target: 82 },
  { dimension: 'Cloud & MLOps', current: 54, target: 78 },
  { dimension: 'Data Modeling', current: 80, target: 86 },
  { dimension: 'Communication', current: 86, target: 85 },
];

export const DASHBOARD_WEEKLY_ACTIVITY = [
  { week: 'W1', hours: 6.5, milestones: 2 },
  { week: 'W2', hours: 8.0, milestones: 3 },
  { week: 'W3', hours: 7.2, milestones: 2 },
  { week: 'W4', hours: 10.5, milestones: 4 },
  { week: 'W5', hours: 9.4, milestones: 3 },
  { week: 'W6', hours: 11.8, milestones: 5 },
];

export const LEARNING_PRIORITIES = [
  {
    title: 'Containerize & Serve Models with Docker + FastAPI',
    impact: '+9% Readiness',
    effort: '12 hrs',
    priority: 'High Priority',
    reason: 'Closes your biggest Cloud Deployment gap for AI/ML Engineer roles.',
  },
  {
    title: 'Experimentation & Causal Inference Case Study',
    impact: '+6% Readiness',
    effort: '8 hrs',
    priority: 'Recommended',
    reason: 'Strengthens applied statistics for both Data Scientist and ML interviews.',
  },
  {
    title: 'Distributed Training & Model Evaluation Harness',
    impact: '+5% Readiness',
    effort: '10 hrs',
    priority: 'Next Up',
    reason: 'Demonstrates production rigor in technical portfolio reviews.',
  },
];
