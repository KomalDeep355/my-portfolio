
### Komal Deep
### Software Engineer | AI & ML Engineer

Building intelligent applications through software engineering, machine learning and research.

[GitHub](https://github.com/KomalDeep355) · [LinkedIn](https://www.linkedin.com/in/deepkomal355/) · [Dev.to](https://dev.to/komal_deep_355) · [Email](mailto:deepkomal355@gmail.com)

---

## About

I'm a Computer Science graduate with a research background and interests in Artificial Intelligence, Machine Learning, Natural Language Processing and Software Engineering.

I enjoy building practical applications, experimenting with emerging technologies and exploring research-driven solutions to real-world problems.

My work focuses on:
- Applied AI and machine learning
- LLM applications, retrieval and agentic systems
- Evidence-grounded and explainable AI workflows
- Backend engineering and API development
- Knowledge graphs and developer tools
- Data governance, evaluation and reproducibility

---

## Selected Work

A selection of projects exploring applied AI, software engineering, experimentation and data-centric systems.

### 01 — Bhoomi Bandhu
**Evidence-led agricultural recovery coordination**

An evidence-led coordination system connecting crop loss, insurance claims, bank loans and dealer ledgers into one traceable farmer recovery case.

**The engineering challenge:** Farmers facing crop loss often manage insurance claims, loan pressure and dealer credit separately, with inconsistent records and no shared evidence trail.

**What I built:**
- Connected recovery cases stored in SQLite.
- Evidence ledger recording source, confidence, method and verdict.
- Superlinked SIE semantic retrieval using BGE-M3 embeddings and reranking.
- Deterministic fuzzy-matching fallback.
- TF-IDF loan-threat language classification.
- FastAPI REST API and MCP server.
- Audited approvals, refusals and evidence reviews.
- Dockerized deployment and pytest evaluation.

**Architecture decisions:** Evidence and AI conclusions remain separate. Semantic retrieval has a fallback, and the system supports decisions rather than automatically making them.

**Stack:** Python, FastAPI, SQLite, Superlinked SIE, BGE-M3, BGE-Reranker, scikit-learn, MCP, Docker, pytest.

[Repository](https://github.com/KomalDeep355/Bhoomi-Bandu) · [Live Demo](https://bhoomi-bandu.onrender.com)

---

### 02 — Swiss Cheese Trial
**Controlled LLM answer-strategy experiment**

A controlled experiment comparing direct, think-first and tool-assisted LLM answering strategies using code-based scoring and Bayesian statistics.

**The engineering challenge:** Answering strategies are often selected by intuition, making it difficult to compare correctness, reliability and token cost objectively.

**What I built:**
- Three experiment arms: direct, think-first and tool-assisted.
- Flagsmith-controlled multivariate assignment.
- Safe calculator and letter-counting tool calls.
- Programmatic correctness checks against ground truth.
- Token and latency guardrails.
- Beta posterior and Bayesian winner analysis.
- Sample-ratio-mismatch safeguards.
- Dashboard for results, token costs and difficult questions.

**Architecture decisions:** Exact tasks use deterministic code-based scoring rather than relying exclusively on an LLM judge. Statistical uncertainty and experiment-integrity checks are part of the evaluation.

**Stack:** Python, FastAPI, Flagsmith, LLM APIs, JavaScript, HTML, CSS, Docker, Bayesian statistics.

[Repository](https://github.com/KomalDeep355/swiss-cheese-trial)

---

### 03 — ClearCue
**Privacy-first AI policy explainer**

An evidence-linked AI assistant that explains privacy policies and answers questions without requiring users to upload sensitive documents to a server.

**Highlights:**
- Browser-based policy analysis.
- BM25 retrieval for relevant policy clauses.
- Chrome Prompt API integration.
- Firebase AI Logic and Gemini.
- On-device-first inference, with cloud processing only with consent.
- Clause-linked findings for traceability.

**Stack:** JavaScript, Vite, Firebase AI Logic, Firebase App Check, Gemini, Chrome Prompt API, BM25.

[Repository](https://github.com/KomalDeep355/ClearCue) · [Live Demo](https://clearcue-6ac00.web.app/)

---

### 04 — The Software Cemetery
**Evidence-first FOSS repository investigator**

Investigates public GitHub repositories and creates evidence-backed repository life stories.

**Highlights:**
- GitHub REST API data collection.
- Repository feature extraction.
- Transparent vitality scoring.
- Evidence ledger connecting claims to repository activity.
- Local Gemma 3 generation through Ollama.
- Markdown report exports.

**Stack:** Python, FastAPI, GitHub REST API, Gemma 3, Ollama, scikit-learn, Jinja2, pytest.

[Repository](https://github.com/KomalDeep355/software-cemetery) · [Live Demo](https://software-cemetery.onrender.com)

---

### 05 — HandoffGraph
**AI-powered contributor handoff and knowledge graph**

Uses Git history and graph relationships to identify contributor dependencies and handoff opportunities.

**Highlights:**
- Git history ingestion.
- Contributor and file graph modeling.
- FalkorDB and Cypher queries.
- PageRank and shortest-path analysis.
- MCP tools.
- Graph-backed contributor handoff plans.

**Stack:** Python, FalkorDB, Cypher, Knowledge Graphs, MCP, AI Agents, Docker.

[Repository](https://github.com/KomalDeep355/HandoffGraph) · [Live Demo](https://handoffgraph.onrender.com/)

---

### 06 — TerraYield 2
**Agricultural AI · Multimodal dataset governance**

A collaborative challenge focused on building a multimodal gold dataset for crop-yield prediction.

**Highlights:**
- Metadata, provenance and lineage audits.
- Source-specific schema definitions.
- Schema versioning and change-approval workflow.
- Machine-readable JSON Schema artifacts.
- Leave-one-year-out cross-validation methodology.
- RMSE and MAE evaluation methodology.

**Focus:** Dataset quality, governance, reproducibility and benchmark design.

---

## Additional Projects

| Project | Description | Links |
|---|---|---|
| Slothcast | Research-informed deadline-risk forecasting using personal planning history, time-aware features and model evaluation. | [Code](https://github.com/KomalDeep355/Slothcast) · [Demo](https://slothcast.onrender.com) |
| Redmargin | Evidence-first GitHub repository and career reviewer with role-based skill assessment and prioritized improvement plans. | [Code](https://github.com/KomalDeep355/Redmargin) · [Demo](https://redmargin.onrender.com) |
| Roamwise | Outdoor and air-quality planner combining weather, PM2.5 forecasts and nearby parks. | [Code](https://github.com/KomalDeep355/Roamwise) · [Demo](https://roamwise-4e26.onrender.com) |
| FriendOS | Voice-and-text task prioritization assistant that turns unstructured thoughts into actionable tasks. | [Code](https://github.com/KomalDeep355/FriendOS) · [Demo](https://friendos-rizl.onrender.com/) |

---

## Research & Leadership

- Research activity represented through two international conference presentations.
- Research interests in AI/ML, NLP and applied machine learning.
- NSS Vice President experience.
- Leadership, coordination and collaborative project experience.
- Technical writing on [Dev.to](https://dev.to/komal_deep_355).

---

## Technical Interests

| Area | Technologies and topics |
|---|---|
| Programming | Python, JavaScript, TypeScript |
| AI & ML | Machine Learning, NLP, LLM applications |
| Retrieval & Agents | BM25, semantic retrieval, MCP, AI agents |
| Backend | FastAPI, REST APIs, SQLite |
| Data & Evaluation | scikit-learn, Pandas, evaluation methodology |
| Graph Systems | FalkorDB, Cypher, knowledge graphs |
| Engineering | Docker, pytest, Git, reproducibility |

---

## About This Portfolio Website

This repository contains the source code for my personal portfolio website.

**Frontend stack**
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Motion

### Website features

- Professional introduction and profile links.
- Experience and positions of responsibility.
- Project categories and detailed case-study modals.
- Achievements and certifications.
- Grouped technical skills.
- Freelance services and contact section.
- Dark/light theme switching.
- Resume viewing and printing interface.

### Repository structure

```text
.
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── assets/
    │   └── images/
    ├── data/
    │   └── portfolioData.ts
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── ProfessionalExperienceSection.tsx
        ├── ProjectsSection.tsx
        ├── ProjectDetailModal.tsx
        ├── PositionsResponsibilitySection.tsx
        ├── AchievementsSection.tsx
        ├── SkillsSection.tsx
        ├── FreelanceSection.tsx
        ├── ContactSection.tsx
        ├── ResumeModal.tsx
        └── Footer.tsx
```

---

## Run Locally

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/KomalDeep355/my-portfolio.git
cd my-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite. The current configuration uses port `3000`:

```text
http://localhost:3000
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run configured TypeScript check |

---

## Updating Portfolio Content

Most portfolio content is maintained in:

`src/data/portfolioData.ts`

Important exports:

- `PROFILE_DATA` — profile, biography and contact links.
- `PROJECTS_DATA` — project cards and case-study content.
- `ACHIEVEMENTS_DATA` — achievements and certifications.
- `SKILL_CATEGORIES` — grouped technical skills.
- `FREELANCE_SERVICES` — service descriptions.
- `RESUME_DATA` — structured resume content.

When adding a project, use the existing `Project` TypeScript interface. Keep project descriptions, metrics, dates, images and links accurate. Only publish performance claims supported by actual evaluation evidence.

---

## Implementation Notes

- The contact form currently performs client-side validation and displays an in-page confirmation; it should not be treated as a verified email-delivery integration.
- The mail-client link opens a pre-filled email in the visitor's default email application.
- Add project-specific screenshots as they become available.
- Verify resume links and external project links before publishing.
- Refer to individual project repositories for implementation details and evaluation evidence.

---

## Contact

Interested in discussing software engineering, applied AI, research or project collaborations?

- **Email:** [deepkomal355@gmail.com](mailto:deepkomal355@gmail.com)
- **GitHub:** [KomalDeep355](https://github.com/KomalDeep355)
- **LinkedIn:** [Komal Deep](https://www.linkedin.com/in/deepkomal355/)
- **Dev.to:** [komal_deep_355](https://dev.to/komal_deep_355)

---

*Built with React, TypeScript and Vite.*
