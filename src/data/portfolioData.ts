export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Distributed Systems' | 'AI & Tooling' | 'Fintech & Web' | 'Open Source';
  featured: boolean;
  image: string;
  shortDescription: string;
  timeFrame: string;
  role: string;
  teamSize: string;
  liveUrl?: string;
  githubUrl?: string;
  metrics: { label: string; value: string; detail: string }[];
  problem: string;
  solution: string;
  architectureHighlights: string[];
  keyDecisions: { decision: string; rationale: string }[];
  techStack: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Award' | 'Open Source' | 'Certification' | 'Speaking' | 'Impact';
  description: string;
  impactMetric: string;
  credentialId?: string;
  verificationUrl?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    experienceYears: string;
    highlight: string;
  }[];
}

export interface FreelanceService {
  id: string;
  title: string;
  timeline: string;
  idealFor: string;
  description: string;
  deliverables: string[];
  startingTier: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  context: string;
}

export const PROFILE_DATA = {
  name: 'Komal Deep',
  tagline: 'Software Engineer | AI & ML Engineer',
  location: 'Haryana, India',
  email: 'deepkomal355@gmail.com',
  github: 'https://github.com/KomalDeep355',
  linkedin: 'https://www.linkedin.com/in/deepkomal355/',
  devto: 'https://dev.to/komal_deep_355',
  resumeUrl: '',
  twitter: '',
  availability: 'Open to freelance projects and collaborations',
  availabilityStatus: 'open' as const,
  headline: 'Building intelligent applications through software engineering, machine learning and research.',
  bio: 'I am a Computer Science graduate with a research background and interests in Artificial Intelligence, Machine Learning, Natural Language Processing and Software Engineering. I enjoy building practical applications, experimenting with emerging technologies and exploring research-driven solutions to real-world problems.',
  stats: [
    { label: 'Research', value: '2 International Conferences' },
    { label: 'Focus', value: 'AI & ML Engineering' },
    { label: 'Leadership', value: 'NSS Vice President' },
    { label: 'Writing', value: 'Dev.to Author' },
  ],
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'bhoomi-bandhu',
    title: 'Bhoomi Bandhu',
    subtitle: 'Evidence-led agricultural recovery coordination',
    category: 'AI & Tooling',
    featured: true,
    image: '/src/assets/images/project_ai_platform_1794217010727.jpg',
    shortDescription: 'An evidence-led coordination system that connects crop loss, insurance claims, bank loans and dealer ledgers into one traceable farmer recovery case.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://bhoomi-bandu.onrender.com',
    githubUrl: 'https://github.com/KomalDeep355/Bhoomi-Bandu',
    metrics: [
      { label: 'Data', value: '100%', detail: 'Synthetic and privacy-safe demo data' },
      { label: 'Semantic engine', value: 'Superlinked', detail: 'BGE-M3 embeddings with reranking' },
      { label: 'Interface', value: 'Web + MCP', detail: 'Browser UI, REST API and MCP server' },
    ],
    problem: 'Farmers facing crop loss often manage insurance claims, loan pressure and dealer credit separately, with inconsistent records and no shared evidence trail.',
    solution: 'Built a decision-support system that reconciles fragmented records, tracks evidence confidence and provenance, checks reporting windows and produces dependency-aware recovery actions.',
    architectureHighlights: [
      'Connected recovery case stored in SQLite',
      'Evidence ledger with source, confidence, method and verdict',
      'Superlinked SIE embeddings and reranking across messy records',
      'Deterministic fuzzy-matching fallback',
      'TF-IDF loan threat-language classification',
      'FastAPI REST API and MCP server',
      'Audited approvals, refusals and evidence reviews',
      'Dockerized deployment with reproducible pytest evaluation',
    ],
    keyDecisions: [
      { decision: 'Keep evidence and AI conclusions separate', rationale: 'Every match or verdict should remain traceable to a source, confidence and extraction method.' },
      { decision: 'Provide a semantic fallback when SIE is unavailable', rationale: 'Core ledger reconciliation should remain usable during service outages or when semantic matching is disabled.' },
      { decision: 'Use decision support instead of automated decisions', rationale: 'Farmers and caseworkers retain approval authority, while every decision is recorded for review.' },
    ],
    techStack: ['Python', 'FastAPI', 'SQLite', 'Superlinked SIE', 'BGE-M3', 'BGE-Reranker', 'scikit-learn', 'MCP', 'Docker', 'pytest'],
  },
  {
    id: 'clearcue',
    title: 'ClearCue',
    subtitle: 'Privacy-first AI policy explainer',
    category: 'AI & Tooling',
    featured: true,
    image: '/src/assets/images/project_ai_platform_1794217010727.jpg',
    shortDescription: 'An evidence-linked AI assistant that explains privacy policies and answers questions without requiring users to upload sensitive documents to a server.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://clearcue-6ac00.web.app/',
    githubUrl: 'https://github.com/KomalDeep355/ClearCue',
    metrics: [
      { label: 'Policy categories', value: '6', detail: 'Privacy Nutrition Label' },
      { label: 'Inference', value: 'Hybrid', detail: 'On-device first, cloud with consent' },
      { label: 'Evidence', value: 'Clause-linked', detail: 'Findings trace back to policy text' },
    ],
    problem: 'Privacy policies are lengthy and difficult to understand. Cloud-based AI summarization can also expose sensitive policy content.',
    solution: 'Built a privacy-first assistant that analyzes policies in the browser, retrieves relevant clauses and explains findings with evidence.',
    architectureHighlights: ['Browser-based policy ingestion', 'BM25 retrieval', 'Chrome Prompt API', 'Firebase AI Logic and Gemini', 'Privacy ledger and private mode'],
    keyDecisions: [
      { decision: 'On-device first, cloud only with consent', rationale: 'Privacy-sensitive documents should not be uploaded without explicit approval.' },
      { decision: 'Evidence verification before presenting answers', rationale: 'AI explanations should be traceable to the original policy.' },
    ],
    techStack: ['JavaScript', 'Vite', 'Firebase AI Logic', 'Firebase App Check', 'Firebase Hosting', 'Gemini', 'Chrome Prompt API', 'BM25'],
  },
  {
    id: 'terrayield-2',
    title: 'TerraYield 2',
    subtitle: 'Agricultural AI · Multimodal dataset governance',
    category: 'AI & Tooling',
    featured: true,
    image: '/src/assets/images/project_ai_platform_1794217010727.jpg',
    shortDescription: 'Contributed to an 8-week collaborative challenge building a multimodal Gold Dataset for crop-yield prediction, focusing on data governance, provenance, schema versioning and benchmark methodology.',
    timeFrame: '2026 · 8-week challenge',
    role: 'Machine Learning Engineer · Contributor',
    teamSize: 'Collaborative, distributed team',
    metrics: [
      { label: 'Data domains', value: '4', detail: 'Satellite, weather, commodity and government-yield sources' },
      { label: 'Governance', value: 'Owned', detail: 'Schemas, versioning rules and change-approval workflow' },
      { label: 'Benchmark', value: 'Co-authored', detail: 'Evaluation and reproducibility methodology' },
    ],
    problem: 'A multimodal crop-yield dataset needs consistent metadata, provenance, lineage and evaluation rules before it can support reliable benchmarking.',
    solution: 'Audited dataset governance gaps, created source-specific schema and versioning artifacts, and helped consolidate the crop-yield benchmark methodology.',
    architectureHighlights: [
      'Metadata, provenance and lineage gap audit',
      'Source-specific schema definitions',
      'Schema versioning and change-approval workflow',
      'Machine-readable JSON Schema artifacts and registry index',
      'Leave-one-year-out cross-validation methodology',
      'RMSE and MAE evaluation metrics',
      'Reproducibility protocol and benchmark issue triage',
    ],
    keyDecisions: [
      { decision: 'Document source-specific schemas and version changes', rationale: 'Different data sources need explicit structures and traceable changes to support consistent dataset governance.' },
      { decision: 'Use leave-one-year-out cross-validation', rationale: 'The benchmark methodology should evaluate generalization across years and document reproducibility requirements.' },
    ],
    techStack: ['Python', 'Machine Learning', 'JSON Schema', 'Data Governance', 'Dataset Provenance', 'Cross-validation', 'RMSE', 'MAE'],
  },
  {
    id: 'swiss-cheese-trial',
    title: 'Swiss Cheese Trial',
    subtitle: 'Controlled LLM answer-strategy experiment',
    category: 'AI & Tooling',
    featured: true,
    image: '/src/assets/images/project_ai_platform_1794217010727.jpg',
    shortDescription: 'A controlled A/B experiment that compares direct, step-by-step and tool-assisted LLM answering strategies using code-based scoring and Bayesian statistics.',
    timeFrame: '2026 · Hackathon',
    role: 'Creator',
    teamSize: 'Independent project',
    githubUrl: 'https://github.com/KomalDeep355/swiss-cheese-trial',
    metrics: [
      { label: 'Test arms', value: '3', detail: 'Direct, think-first and tool-assisted strategies' },
      { label: 'Scoring', value: 'Code-based', detail: 'Ground-truth checks without a judge model' },
      { label: 'Analysis', value: 'Bayesian', detail: 'Best-arm probability, lift and token cost' },
    ],
    problem: 'LLM answering strategies are often selected by intuition, making it difficult to compare correctness, reliability and token cost objectively.',
    solution: 'Built a Flagsmith-controlled experiment that assigns traffic across three answering strategies, evaluates answers against ground truth and reports statistically grounded results.',
    architectureHighlights: [
      'Flagsmith multivariate assignment across direct, think-first and tool arms',
      'Safe calculator and letter-counting tool calls',
      'Code-based correctness checks against ground truth',
      'Provider-reported token and latency guardrails',
      'Beta posterior and Bayesian winner analysis',
      'Sample-ratio-mismatch safeguards',
      'Dashboard for results, token costs and hardest questions',
    ],
    keyDecisions: [
      { decision: 'Score answers with code instead of a judge model', rationale: 'Exact arithmetic, counting and comparison tasks need deterministic ground-truth verification.' },
      { decision: 'Use Bayesian analysis and SRM safeguards', rationale: 'The dashboard should report uncertainty and refuse to trust broken traffic assignment.' },
    ],
    techStack: ['Python', 'FastAPI', 'Flagsmith', 'LLM APIs', 'JavaScript', 'HTML', 'CSS', 'Docker', 'Bayesian Statistics'],
  },
  {
    id: 'software-cemetery',
    title: 'The Software Cemetery',
    subtitle: 'Evidence-first FOSS repository investigator',
    category: 'Open Source',
    featured: true,
    image: '/src/assets/images/project_cloud_analytics_1794217009675.jpg',
    shortDescription: 'Investigates public GitHub repositories and creates evidence-backed repository life stories using local Gemma.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://software-cemetery.onrender.com',
    githubUrl: 'https://github.com/KomalDeep355/software-cemetery',
    metrics: [
      { label: 'Scoring', value: '0–100', detail: 'Transparent vitality assessment' },
      { label: 'Evidence', value: 'Linked', detail: 'Claims connect to GitHub sources' },
      { label: 'AI', value: 'Local Gemma', detail: 'Ollama-based generation' },
    ],
    problem: 'Repository inactivity is often interpreted as abandonment without considering actual project evidence.',
    solution: 'Built an investigator that examines repository activity, creates a vitality assessment and generates evidence-linked reports.',
    architectureHighlights: ['GitHub REST API collection', 'Repository feature extraction', 'Transparent vitality scoring', 'Evidence ledger', 'Gemma 3 through Ollama', 'Markdown exports'],
    keyDecisions: [
      { decision: 'Separate evidence from generated storytelling', rationale: 'A generated narrative must not be mistaken for verified repository history.' },
      { decision: 'Keep the local model optional', rationale: 'The application should retain a deterministic fallback.' },
    ],
    techStack: ['Python', 'FastAPI', 'GitHub REST API', 'Gemma 3', 'Ollama', 'scikit-learn', 'Jinja2', 'Pytest'],
  },
  {
    id: 'slothcast',
    title: 'Slothcast',
    subtitle: 'Research-informed procrastination forecaster',
    category: 'AI & Tooling',
    featured: true,
    image: '/src/assets/images/project_ai_platform_1794217010727.jpg',
    shortDescription: 'A deadline-risk forecasting application that learns from personal planning history.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://slothcast.onrender.com',
    githubUrl: 'https://github.com/KomalDeep355/Slothcast',
    metrics: [
      { label: 'Prediction', value: 'Time-aware', detail: 'Rolling-origin evaluation' },
      { label: 'Data', value: 'Provenance-aware', detail: 'Verified, inferred and synthetic labels' },
      { label: 'Forecasting', value: 'TabPFN', detail: 'Compared with classical baselines' },
    ],
    problem: 'Productivity applications track completed tasks but rarely estimate whether planned work is likely to be postponed.',
    solution: 'Developed a forecasting system that uses personal check-ins and task history to estimate deadline risk.',
    architectureHighlights: ['Time-aware features', 'Rolling-origin evaluation', 'TabPFN and classical baselines', 'Local Gemma planner', 'LLM output guardrails', 'Data-sufficiency gating'],
    keyDecisions: [
      { decision: 'Prevent future-data leakage', rationale: 'A forecast must only use information available before the prediction date.' },
      { decision: 'Add a data-sufficiency gate', rationale: 'The application should not show misleading probabilities without enough history.' },
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'TabPFN', 'Gemma', 'Ollama', 'Streamlit', 'Pytest', 'GitHub Actions'],
  },
  {
    id: 'handoffgraph',
    title: 'HandoffGraph',
    subtitle: 'AI-powered contributor handoff and knowledge graph',
    category: 'Distributed Systems',
    featured: true,
    image: '/src/assets/images/project_fintech_engine_1794217010951.jpg',
    shortDescription: 'Uses Git history and graph relationships to identify contributor dependencies and handoff opportunities.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://handoffgraph.onrender.com/',
    githubUrl: 'https://github.com/KomalDeep355/HandoffGraph',
    metrics: [
      { label: 'Graph model', value: 'Multi-graph', detail: 'Repository-specific knowledge graphs' },
      { label: 'Evidence', value: 'Cypher', detail: 'Inspectable graph queries' },
      { label: 'Output', value: 'Actionable', detail: 'Contributor handoff plans' },
    ],
    problem: 'Important codebase knowledge can be concentrated in a few contributors, creating continuity risk.',
    solution: 'Built an AI agent that explores repository history through FalkorDB and creates evidence-backed contributor handoff plans.',
    architectureHighlights: ['Git history ingestion', 'Contributor and file graph modeling', 'FalkorDB and Cypher queries', 'PageRank and shortest paths', 'MCP tools', 'Graph-backed plans'],
    keyDecisions: [
      { decision: 'Make the graph the source of agent knowledge', rationale: 'The agent should reason over actual graph results.' },
      { decision: 'Expose underlying queries', rationale: 'Users should be able to inspect the evidence behind recommendations.' },
    ],
    techStack: ['Python', 'FalkorDB', 'Cypher', 'Knowledge Graphs', 'MCP', 'AI Agents', 'Docker'],
  },
  {
    id: 'redmargin',
    title: 'Redmargin',
    subtitle: 'Evidence-first GitHub career and repository reviewer',
    category: 'AI & Tooling',
    featured: true,
    image: '/src/assets/images/project_cloud_analytics_1794217009675.jpg',
    shortDescription: 'Reviews public GitHub repositories against target engineering roles and produces improvement plans.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://redmargin.onrender.com',
    githubUrl: 'https://github.com/KomalDeep355/Redmargin',
    metrics: [
      { label: 'Target roles', value: '4', detail: 'FDE, Data Scientist, NLP/ML and SWE' },
      { label: 'Analysis', value: 'Evidence-first', detail: 'Repository-grounded skill assessment' },
      { label: 'Planning', value: 'Personalized', detail: 'Ranked fixes and timelines' },
    ],
    problem: 'Developers struggle to know whether their repositories demonstrate skills required for a target engineering role.',
    solution: 'Built a repository reviewer that evaluates observable evidence and generates prioritized improvement plans.',
    architectureHighlights: ['GitHub API inspection', 'Deterministic skill-evidence matrix', 'Job-posting analysis', 'Open-weight LLM explanations', 'Unsupported-claim filtering'],
    keyDecisions: [
      { decision: 'Separate deterministic scoring from LLM explanations', rationale: 'The model should not invent numerical scores or findings.' },
      { decision: 'Mark unavailable evidence as not assessed', rationale: 'A missing visible skill does not prove a developer lacks it.' },
    ],
    techStack: ['Python', 'FastAPI', 'GitHub REST API', 'scikit-learn', 'OpenAI-compatible LLMs', 'HTML', 'CSS', 'JavaScript', 'Pytest'],
  },
  {
    id: 'roamwise',
    title: 'Roamwise',
    subtitle: 'AI-assisted outdoor and air-quality planner',
    category: 'AI & Tooling',
    featured: true,
    image: '/src/assets/images/project_ai_platform_1794217010727.jpg',
    shortDescription: 'Combines hourly PM2.5 forecasts, activity rules, weather and nearby parks to help users plan outdoor activity.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://roamwise-4e26.onrender.com',
    githubUrl: 'https://github.com/KomalDeep355/Roamwise',
    metrics: [
      { label: 'Forecast', value: '24 hours', detail: 'Hourly PM2.5 outlook' },
      { label: 'Languages', value: '3', detail: 'English, Hindi and Hinglish' },
      { label: 'Recommendations', value: 'Rule-based', detail: 'Activity-specific thresholds' },
    ],
    problem: 'Checking air quality alone does not explain whether a particular outdoor activity is suitable.',
    solution: 'Built an outdoor planning assistant combining forecasts, weather, parks and transparent decision rules.',
    architectureHighlights: ['Open-Meteo integration', 'OpenStreetMap park discovery', 'SQLite caching', 'Activity recommendation rules', 'Gemma explanations', 'Map and forecast chart'],
    keyDecisions: [{ decision: 'Keep recommendations separate from the language model', rationale: 'The LLM explains the rule-based verdict but cannot override it.' }],
    techStack: ['Python', 'FastAPI', 'SQLite', 'Open-Meteo', 'OpenStreetMap', 'Overpass API', 'Gemma 3', 'Ollama', 'JavaScript'],
  },
  {
    id: 'friendos',
    title: 'FriendOS',
    subtitle: 'Multilingual AI task prioritization assistant',
    category: 'AI & Tooling',
    featured: false,
    image: '/src/assets/images/project_ai_platform_1794217010727.jpg',
    shortDescription: 'Transforms a free-form brain dump into prioritized tasks and realistic next actions.',
    timeFrame: '2026',
    role: 'Creator',
    teamSize: 'Independent project',
    liveUrl: 'https://friendos-rizl.onrender.com/',
    githubUrl: 'https://github.com/KomalDeep355/FriendOS',
    metrics: [
      { label: 'Languages', value: '4', detail: 'English, Hindi, Punjabi and Hinglish' },
      { label: 'Planning', value: '30 minutes', detail: 'Concrete next-action suggestions' },
      { label: 'Input', value: 'Voice + Text', detail: 'Natural brain-dump interaction' },
    ],
    problem: 'Decision overload makes it difficult to decide what to work on first.',
    solution: 'Created an AI thinking partner that turns unstructured input into prioritized tasks and manageable next steps.',
    architectureHighlights: ['Natural-language task input', 'Browser microphone recording', 'FastAPI task endpoint', 'Llama model integration', 'ElevenLabs transcription', 'Output validation'],
    keyDecisions: [
      { decision: 'Never invent tasks or deadlines', rationale: 'The assistant should organize what users provide.' },
      { decision: 'Keep the frontend lightweight', rationale: 'A simple interface avoids unnecessary framework complexity.' },
    ],
    techStack: ['Python', 'FastAPI', 'HTML', 'CSS', 'JavaScript', 'Llama 3.2', 'Ollama', 'ElevenLabs Scribe v2', 'Render'],
  },
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  { id: 'icmsci-2026', title: 'International Research Paper Presentation', issuer: 'ICMSCI-2026', year: '2026', category: 'Speaking', description: 'Presented "Encoding Anxiety Relapse Using Artificial Intelligence" at the International Conference on Mathematical Sciences and Computational Intelligence on 21 February 2026.', impactMetric: 'International Conference Presentation' },
  { id: 'sharesd-26', title: 'International Research Paper Presentation', issuer: 'SHARESD-26', year: '2026', category: 'Speaking', description: 'Presented "Multimodal Machine Learning for Anxiety Relapse Prediction Using Logistic Regression and Random Forests" at the international conference on 19 July 2026.', impactMetric: 'Second International Conference' },
  { id: 'nss-vice-president', title: 'Vice President — National Service Scheme', issuer: 'Keshav Mahavidyalaya, University of Delhi', year: 'Oct 2023 – Sep 2024', category: 'Impact', description: 'Led and coordinated 60 student volunteers across community service and outreach activities, managing volunteer coordination, task allocation and event planning.', impactMetric: 'Led 60 Volunteers' },
  { id: 'nss-member', title: 'Member — National Service Scheme', issuer: 'Keshav Mahavidyalaya, University of Delhi', year: 'Dec 2022 – Oct 2023', category: 'Impact', description: 'Participated in community service, awareness and outreach activities and supported camps, drives and the EKATHVA NSS annual fest.', impactMetric: 'Community Service' },
  { id: 'aspire', title: 'Aspire Leaders Program — Cohort 3', issuer: 'Aspire Institute', year: '2026', category: 'Impact', description: 'Selected for Cohort 3 of the Aspire Leaders Program.', impactMetric: 'Leadership Development' },
  { id: 'huggingface-agents', title: 'AI Agents Fundamentals', issuer: 'Hugging Face', year: '2026', category: 'Certification', description: 'Completed the AI Agents Fundamentals learning program.', impactMetric: 'AI Agents', credentialId: 'UstatDeep' },
  { id: 'huggingface-llm', title: 'Fundamentals of LLM Course', issuer: 'Hugging Face', year: '2026', category: 'Certification', description: 'Completed the Fundamentals of Large Language Models course.', impactMetric: 'Large Language Models' },
  { id: 'eblitzine', title: 'Yearbook Editor — E-Blitzine', issuer: 'Keshav Mahavidyalaya, University of Delhi', year: 'College Responsibility', category: 'Impact', description: 'Contributed to yearbook content planning, editorial work and publication activities.', impactMetric: 'Editorial Leadership' },
  { id: 'dwarika', title: 'College Magazine Editor — Dwarika', issuer: 'Keshav Mahavidyalaya, University of Delhi', year: 'College Responsibility', category: 'Impact', description: 'Worked on college magazine editorial and publication-related activities.', impactMetric: 'Editorial Leadership' },
  { id: 'github-prs', title: 'Merged Pull Requests', issuer: 'GitHub', year: 'Public Activity', category: 'Open Source', description: 'Public pull requests authored and merged under the KomalDeep355 GitHub account.', impactMetric: 'GitHub Activity', verificationUrl: 'https://github.com/pulls?q=is%3Apr+author%3AKomalDeep355+is%3Amerged' },
  { id: 'github-issues', title: 'Issues Opened', issuer: 'GitHub', year: 'Public Activity', category: 'Open Source', description: 'Public issues created to report, discuss or improve projects under the KomalDeep355 GitHub account.', impactMetric: 'GitHub Community', verificationUrl: 'https://github.com/issues?q=is%3Aissue+author%3AKomalDeep355' },
  { id: 'github-reviews', title: 'Pull Request Reviews', issuer: 'GitHub', year: 'Public Activity', category: 'Open Source', description: 'Public pull requests reviewed under the KomalDeep355 GitHub account.', impactMetric: 'Code Review', verificationUrl: 'https://github.com/pulls?q=is%3Apr+reviewed-by%3AKomalDeep355' },
  { id: 'yuvamanthan', title: 'Viksit Bharat Ambassador Club', issuer: 'Yuvamanthan, Keshav Mahavidyalaya', year: '2026', category: 'Impact', description: 'Associated with the Viksit Bharat Ambassador Club.', impactMetric: 'Student Community' },
  { id: 'haryana-essay', title: 'State-Level Essay Writing Competition', issuer: 'Haryana State Council for Science Innovation and Technology', year: '2026', category: 'Award', description: 'Recognized participation in a state-level essay writing competition.', impactMetric: 'State-Level Participation' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { title: 'Machine Learning & AI', description: 'Applied machine learning, intelligent applications and model experimentation.', skills: [
    { name: 'Machine Learning', level: 'Proficient', experienceYears: 'Project work', highlight: 'Prediction, evaluation and model comparison' },
    { name: 'scikit-learn', level: 'Proficient', experienceYears: 'Project work', highlight: 'Classification and predictive modeling' },
    { name: 'TabPFN', level: 'Proficient', experienceYears: 'Project work', highlight: 'Small tabular dataset experimentation' },
    { name: 'LLM Applications', level: 'Proficient', experienceYears: 'Project work', highlight: 'Gemma, Llama and Gemini integrations' },
    { name: 'AI Agents', level: 'Proficient', experienceYears: 'Project work', highlight: 'Tool calling, validation and agent workflows' },
    { name: 'Ollama', level: 'Proficient', experienceYears: 'Project work', highlight: 'Local open-weight model inference' },
  ] },
  { title: 'NLP & Retrieval', description: 'Language applications, retrieval systems and evidence-grounded AI.', skills: [
    { name: 'Natural Language Processing', level: 'Proficient', experienceYears: 'Project work', highlight: 'Language-oriented AI applications' },
    { name: 'BM25 Retrieval', level: 'Proficient', experienceYears: 'Project work', highlight: 'Document and policy retrieval' },
    { name: 'Prompt Engineering', level: 'Proficient', experienceYears: 'Project work', highlight: 'Structured outputs and model constraints' },
    { name: 'Multilingual AI', level: 'Proficient', experienceYears: 'Project work', highlight: 'English, Hindi, Punjabi and Hinglish applications' },
  ] },
  { title: 'Python & Data Engineering', description: 'Backend services, data processing and API development.', skills: [
    { name: 'Python', level: 'Proficient', experienceYears: 'Project work', highlight: 'AI applications and backend development' },
    { name: 'FastAPI', level: 'Proficient', experienceYears: 'Project work', highlight: 'REST APIs and application backends' },
    { name: 'Pandas & NumPy', level: 'Proficient', experienceYears: 'Project work', highlight: 'Data processing and analysis' },
    { name: 'SQL / SQLite', level: 'Proficient', experienceYears: 'Project work', highlight: 'Data storage and querying' },
    { name: 'DuckDB', level: 'Proficient', experienceYears: 'Project work', highlight: 'Structured evidence queries' },
  ] },
  { title: 'Software Engineering & Developer Tools', description: 'Building usable applications, integrations and graph-driven systems.', skills: [
    { name: 'JavaScript', level: 'Proficient', experienceYears: 'Project work', highlight: 'Interactive web applications' },
    { name: 'TypeScript', level: 'Proficient', experienceYears: 'Project work', highlight: 'Typed application development' },
    { name: 'Vite', level: 'Proficient', experienceYears: 'Project work', highlight: 'Frontend development and build tooling' },
    { name: 'Git & GitHub', level: 'Proficient', experienceYears: 'Ongoing', highlight: 'Version control and repository workflows' },
    { name: 'Pytest', level: 'Proficient', experienceYears: 'Project work', highlight: 'Automated testing' },
    { name: 'MCP', level: 'Proficient', experienceYears: 'Project work', highlight: 'Model Context Protocol integrations' },
    { name: 'FalkorDB', level: 'Proficient', experienceYears: 'Project work', highlight: 'Graph-based knowledge representation' },
  ] },
];

export const FREELANCE_SERVICES: FreelanceService[] = [
  { id: 'ml-prototyping', title: 'ML / AI Prototyping', timeline: 'Scoped per project', idealFor: 'Founders, students, researchers and small teams validating an applied AI idea.', description: 'Build a focused proof of concept for a machine-learning or AI-powered workflow, with clear assumptions and a testable implementation.', deliverables: ['Problem framing and technical approach', 'Prototype implementation', 'Baseline evaluation and documented limitations', 'Setup instructions and handoff notes'], startingTier: 'Custom scope' },
  { id: 'nlp-applications', title: 'NLP & LLM Applications', timeline: 'Scoped per project', idealFor: 'Teams working on document understanding, language interfaces or AI-assisted workflows.', description: 'Develop practical NLP and LLM features with attention to user experience, evaluation and failure cases.', deliverables: ['NLP / LLM workflow design', 'API or application integration', 'Evaluation examples and edge-case checks', 'Documentation and handoff'], startingTier: 'Custom scope' },
  { id: 'api-data', title: 'Python APIs & Data Workflows', timeline: 'Scoped per project', idealFor: 'Teams that need a small backend, data-processing workflow or integration.', description: 'Build or improve Python services and data workflows that support an AI or analytics product.', deliverables: ['API or data-pipeline implementation', 'Input validation and error handling', 'Basic automated tests', 'Run and deployment guidance'], startingTier: 'Custom scope' },
];

export const TESTIMONIALS_DATA: Testimonial[] = [];

export const RESUME_DATA = {
  summary: 'Computer Science (Hons. with Research) graduate interested in Software Engineering, Artificial Intelligence, Machine Learning and Natural Language Processing. Experienced in building research-oriented and practical applications involving predictive modeling, LLMs, graph-based systems, backend APIs and multilingual AI.',
  experience: [
    {
      company: 'Omdena',
      role: 'Machine Learning Engineer · Part-time',
      period: 'Jul 2026 – Present',
      location: 'Remote',
      highlights: [
        'Leading the Solar team for the GeoDataScout project within Omdena’s geospatial project.',
        'Leading the GovOps team for the GeoBench project within Omdena’s geospatial project.',
        'Selected as a developer on TerraYield 2, an 8-week collaborative agricultural AI and data-engineering challenge building a multimodal Gold Dataset for crop-yield prediction.',
        'Audited metadata, provenance and lineage gaps across satellite imagery, weather, commodity and government-yield sources, consolidating findings into a governance gap summary.',
        'Owned the schema governance package, including source-specific schemas, versioning rules, a change-approval flow, a changelog template, machine-readable JSON Schema artifacts and a registry index.',
        'Co-authored the crop-yield benchmark methodology package covering leave-one-year-out cross-validation, RMSE/MAE metrics and a reproducibility protocol.',
        'Triaged benchmark-surfaced Gold Dataset issues by severity, downstream impact and likely resolution path.',
        'Collaborated with a distributed, multi-timezone team using GitHub and shared documentation.',
      ],
    },
  ],
  education: [
    { institution: 'Keshav Mahavidyalaya, University of Delhi', degree: 'B.Sc. (Hons.) Computer Science with Research', period: '2022 – 2026', honors: 'Computer Science · Research' },
  ],
  certifications: [
    'AI Agents Fundamentals — Hugging Face (August 2026)',
    'Fundamentals of LLM Course — Hugging Face',
  ],
  research: [
    { title: 'Encoding Anxiety Relapse Using Artificial Intelligence', conference: 'ICMSCI-2026', date: '21 February 2026' },
    { title: 'Multimodal Machine Learning for Anxiety Relapse Prediction Using Logistic Regression and Random Forests', conference: 'SHARESD-26', date: '19 July 2026' },
  ],
  leadership: [
    'Vice President, National Service Scheme — Keshav Mahavidyalaya (Oct 2023 – Sep 2024): Led and coordinated 60 student volunteers across community service and outreach activities; managed volunteer coordination, task allocation and event planning.',
    'Member, National Service Scheme — Keshav Mahavidyalaya (Dec 2022 – Oct 2023): Participated in community service, awareness and outreach activities; supported camps, drives and the EKATHVA NSS annual fest.',
    'Yearbook Editor — E-Blitzine',
    'College Magazine Editor — Dwarika',
    'Viksit Bharat Ambassador Club — Yuvamanthan',
    'Aspire Leaders Program — Cohort 3',
  ],
};
