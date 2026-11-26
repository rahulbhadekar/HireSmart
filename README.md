
<div align="center">

<img src="frontend/public/favicon.svg" width="95" alt="HireSmart Logo"/>

# HireSmart

### Intelligent Recruitment. Smarter Career Decisions.

An intelligent full-stack recruitment platform combining resume intelligence, skill-based recommendations, explainable candidate matching, and modern recruitment workflows.

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&pause=1000&color=8B5CF6&center=true&vCenter=true&width=700&lines=Intelligent+Recruitment+Platform;AI-Powered+Resume+Intelligence;Skill-Based+Job+Recommendations;Connecting+Talent+with+Opportunity" alt="HireSmart"/>

<br/>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

<br/>

[Overview](#-overview) •
[Features](#-core-features) •
[AI Engine](#-resume-intelligence--matching-engine) •
[Architecture](#-system-architecture) •
[Installation](#-getting-started) •
[Developer](#-meet-the-developer)

<br/>

![Status](https://img.shields.io/badge/Status-Active_Development-22C55E?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-Full_Stack-8B5CF6?style=flat-square)
![API](https://img.shields.io/badge/API-RESTful-FF6C37?style=flat-square)
![Tests](https://img.shields.io/badge/Backend_Tests-319_Passed-22C55E?style=flat-square)

</div>

---

## 🎯 Overview

**HireSmart** is a full-stack recruitment and career intelligence platform built to simplify the connection between candidates and recruiters.

Instead of functioning as a traditional job portal, HireSmart combines recruitment workflows with resume processing, technical skill extraction, job recommendations, and explainable candidate evaluation.

The platform is designed around three dedicated experiences:

- **Candidates** — Discover opportunities, analyze resumes, identify skill gaps, and manage applications.
- **Recruiters** — Monitor recruitment activities and evaluate applicants using explainable matching techniques.
- **Administrators** — Manage platform data through a centralized administration interface.

> The goal is not simply to help people find jobs, but to help them understand how their skills align with opportunities.

---

## ⚡ Project Highlights

<div align="center">

| 🤖 Intelligence | 🔐 Security | 🏗️ Architecture |
|:---:|:---:|:---:|
| Resume Analysis | JWT Authentication | Modular Django Backend |
| Skill Extraction | Role-Based Access | Component-Based React |
| Candidate Matching | Privacy-Aware Evaluation | REST API Architecture |
| Job Recommendations | Protected Endpoints | PostgreSQL Database |

| 📊 Analytics | ⚙️ Engineering | 🎨 Experience |
|:---:|:---:|:---:|
| Recruitment Dashboard | 319 Backend Tests Passed | Responsive Interface |
| Application Tracking | Route-Based Code Splitting | Interactive Dashboards |
| Skill Gap Analysis | API Request Cancellation | Loading & Error States |
| Matching Reports | Environment Configuration | Modern UI Components |

</div>

---

## ✨ Core Features

<table>
<tr>
<td width="50%" valign="top">

### 👨‍💻 Candidate Workspace

- Personalized career dashboard
- Professional profile management
- Technical skill management
- Resume upload and management
- Intelligent resume analysis
- Resume-to-job matching
- Personalized job recommendations
- Skill gap identification
- Advanced job search
- Saved job management
- Application tracking
- Notification management
- Account settings

</td>
<td width="50%" valign="top">

### 🏢 Recruiter Workspace

- Dedicated recruitment dashboard
- Professional recruiter profile
- Recruitment statistics
- Application pipeline visualization
- Recent applications overview
- Recent job postings
- Explainable candidate matching
- Technical skill evaluation
- Experience evaluation
- Candidate ranking
- Matching score breakdown
- Privacy-aware candidate access

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🌐 Public Platform

- Modern responsive landing page
- Job discovery and exploration
- Advanced search filters
- Detailed job information
- Company information
- About page
- Contact and support system
- Role-based navigation

</td>
<td width="50%" valign="top">

### ⚙️ Administration

- User management
- Candidate and recruiter records
- Company management
- Job management
- Technical skill management
- Application records
- Resume analysis history
- Contact message management

</td>
</tr>
</table>

---

## 🧠 Resume Intelligence & Matching Engine

HireSmart uses a combination of rule-based skill extraction, text processing, weighted scoring, and similarity techniques to support recruitment and career decisions.

### Resume Processing Pipeline

<div align="center">

<img src="docs/animations/resume-workflow.gif" width="100%" alt="resume-workflow.gif"/>

</div>

<details>
<summary>View detailed technical diagram</summary>

```mermaid
flowchart TD
    A["PDF Resume Upload"] --> B["Supabase Storage"]
    B --> C["PDF Text Extraction"]
    C --> D["Text Preprocessing"]
    D --> E["Technical Skill Extraction"]
    E --> F["Skill Normalization"]
    F --> G["Job Requirement Analysis"]
    G --> H["Matching Engine"]
    H --> I["Match Score"]
    H --> J["Missing Skills"]
    H --> K["Job Recommendations"]

    style A fill:#7C3AED,color:#fff
    style H fill:#2563EB,color:#fff
    style I fill:#059669,color:#fff
    style J fill:#D97706,color:#fff
    style K fill:#7C3AED,color:#fff
```

</details>

### Intelligent Capabilities

| Capability | Implementation |
|---|---|
| Resume Processing | PDF text extraction using PyMuPDF |
| Skill Recognition | Dictionary-based extraction |
| Skill Normalization | Canonical names and alias mapping |
| Job Matching | Required and optional skill comparison |
| Experience Evaluation | Job-specific experience requirements |
| Text Similarity | TF-IDF and cosine similarity; diagnostic, disabled by default |
| Candidate Ranking | Weighted evidence-based evaluation |
| Explainability | Matched skills, missing skills and score breakdown |
| Recommendations | Skill-based job relevance scoring |

### Recruiter Matching Workflow

<div align="center">

<img src="docs/animations/candidate-matching.gif" width="100%" alt="candidate-matching.gif"/>

</div>

<details>
<summary>View detailed technical diagram</summary>

```mermaid
flowchart LR
    A["Select Job"] --> B["Retrieve Applicants"]
    B --> C["Privacy Validation"]
    C --> D["Skill Evaluation"]
    C --> E["Experience Evaluation"]
    D --> F["Weighted Scoring"]
    E --> F
    F --> G["Explainable Ranking"]
    G --> H["Human Review"]

    style C fill:#D97706,color:#fff
    style F fill:#7C3AED,color:#fff
    style H fill:#059669,color:#fff
```

</details>

> Matching scores represent available job-related evidence. They are not hiring probabilities and must not replace human recruitment decisions.

---

## Platform Showcase

Explore the HireSmart platform through actual application screenshots.

<table>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 01</b>
<br><br>
<img src="docs/screenshots/showcase-113326.png" width="100%" alt="HireSmart Interface 01">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 02</b>
<br><br>
<img src="docs/screenshots/showcase-113348.png" width="100%" alt="HireSmart Interface 02">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 03</b>
<br><br>
<img src="docs/screenshots/showcase-113403.png" width="100%" alt="HireSmart Interface 03">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 04</b>
<br><br>
<img src="docs/screenshots/showcase-113415.png" width="100%" alt="HireSmart Interface 04">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 05</b>
<br><br>
<img src="docs/screenshots/showcase-113422.png" width="100%" alt="HireSmart Interface 05">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 06</b>
<br><br>
<img src="docs/screenshots/showcase-113502.png" width="100%" alt="HireSmart Interface 06">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 07</b>
<br><br>
<img src="docs/screenshots/showcase-113622.png" width="100%" alt="HireSmart Interface 07">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 08</b>
<br><br>
<img src="docs/screenshots/showcase-113651.png" width="100%" alt="HireSmart Interface 08">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 09</b>
<br><br>
<img src="docs/screenshots/showcase-113711.png" width="100%" alt="HireSmart Interface 09">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 10</b>
<br><br>
<img src="docs/screenshots/showcase-113723.png" width="100%" alt="HireSmart Interface 10">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 11</b>
<br><br>
<img src="docs/screenshots/showcase-113956.png" width="100%" alt="HireSmart Interface 11">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 12</b>
<br><br>
<img src="docs/screenshots/showcase-114014.png" width="100%" alt="HireSmart Interface 12">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 13</b>
<br><br>
<img src="docs/screenshots/showcase-114133.png" width="100%" alt="HireSmart Interface 13">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 14</b>
<br><br>
<img src="docs/screenshots/showcase-114145.png" width="100%" alt="HireSmart Interface 14">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 15</b>
<br><br>
<img src="docs/screenshots/showcase-114155.png" width="100%" alt="HireSmart Interface 15">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 16</b>
<br><br>
<img src="docs/screenshots/showcase-114209.png" width="100%" alt="HireSmart Interface 16">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 17</b>
<br><br>
<img src="docs/screenshots/showcase-114256.png" width="100%" alt="HireSmart Interface 17">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 18</b>
<br><br>
<img src="docs/screenshots/showcase-114325.png" width="100%" alt="HireSmart Interface 18">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 19</b>
<br><br>
<img src="docs/screenshots/showcase-114433.png" width="100%" alt="HireSmart Interface 19">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>HireSmart Interface 20</b>
<br><br>
<img src="docs/screenshots/showcase-114443.png" width="100%" alt="HireSmart Interface 20">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>Job Recommendations</b>
<br><br>
<img src="docs/screenshots/showcase-114502.png" width="100%" alt="Job Recommendations">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>Candidate Notifications</b>
<br><br>
<img src="docs/screenshots/showcase-114600.png" width="100%" alt="Candidate Notifications">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>Recruiter Dashboard</b>
<br><br>
<img src="docs/screenshots/showcase-114847.png" width="100%" alt="Recruiter Dashboard">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>Recruitment Pipeline</b>
<br><br>
<img src="docs/screenshots/showcase-114857.png" width="100%" alt="Recruitment Pipeline">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>Recruiter Profile</b>
<br><br>
<img src="docs/screenshots/showcase-114907.png" width="100%" alt="Recruiter Profile">
<br><br>
</td>
<td width="50%" align="center" valign="top">
<b>AI Candidate Matching</b>
<br><br>
<img src="docs/screenshots/showcase-114921.png" width="100%" alt="AI Candidate Matching">
<br><br>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<b>Recruiter Features</b>
<br><br>
<img src="docs/screenshots/showcase-115016.png" width="100%" alt="Recruiter Features">
<br><br>
</td>
<td width="50%"></td>
</tr>
</table>

---

## 🏗️ System Architecture

<div align="center">

<img src="docs/animations/system-architecture.gif" width="100%" alt="system-architecture.gif"/>

</div>

<details>
<summary>View detailed technical diagram</summary>

```mermaid
flowchart TB
    subgraph Clients["Client Layer"]
        A["Candidate Portal"]
        B["Recruiter Portal"]
        C["Public Website"]
    end

    subgraph Frontend["Frontend Layer"]
        D["React + Vite"]
        E["React Router"]
        F["Axios API Client"]
    end

    subgraph Backend["Backend Layer"]
        G["Django REST Framework"]
        H["JWT Authentication"]
        I["Business Logic"]
        J["Resume Intelligence"]
        K["Matching Services"]
    end

    subgraph Data["Data & Storage Layer"]
        L[("PostgreSQL")]
        M["Supabase Storage"]
    end

    A --> D
    B --> D
    C --> D
    D --> E
    D --> F
    F --> G
    G --> H
    G --> I
    I --> J
    I --> K
    I --> L
    J --> M
    J --> K

    style D fill:#0891B2,color:#fff
    style G fill:#065F46,color:#fff
    style K fill:#7C3AED,color:#fff
    style L fill:#2563EB,color:#fff
    style M fill:#059669,color:#fff
```

</details>

---

## 🛠️ Technology Stack

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=react,js,html,css,tailwind,vite" alt="Frontend Technologies"/>

### Backend & Database

<img src="https://skillicons.dev/icons?i=python,django,postgres,supabase" alt="Backend Technologies"/>

### Development Tools

<img src="https://skillicons.dev/icons?i=git,github,vscode,postman" alt="Development Tools"/>

</div>

| Category | Technology |
|---|---|
| Frontend Framework | React.js |
| Backend Framework | Django |
| REST API | Django REST Framework |
| Database | PostgreSQL |
| Authentication | JWT / Simple JWT |
| Cloud File Storage | Supabase Storage |
| PDF Processing | PyMuPDF |
| Numerical Processing | NumPy |
| Styling | Tailwind CSS |
| Animations | Motion |
| Data Visualization | Recharts |
| Icons | Lucide React |
| HTTP Client | Axios |
| Routing | React Router |
| Build System | Vite |
| Version Control | Git |

---

## 📂 Repository Structure

```text
HireSmart/
│
├── backend/
│   ├── accounts/          # Authentication and users
│   ├── applications/      # Job applications
│   ├── candidates/        # Candidate workspace
│   ├── companies/         # Company information
│   ├── config/            # Django configuration
│   ├── contacts/          # Contact management
│   ├── jobs/              # Job listings and search
│   ├── notifications/     # Notification system
│   ├── recruiters/        # Recruitment and matching
│   ├── resumes/           # Resume intelligence
│   ├── skills/            # Technical skill database
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── config/        # Application configuration
│   │   ├── hooks/         # React hooks
│   │   ├── layouts/       # Workspace layouts
│   │   ├── pages/         # Application pages
│   │   ├── routes/        # Application routing
│   │   ├── services/      # API communication
│   │   └── utils/         # Utility functions
│   ├── package.json
│   └── index.html
│
├── docs/
│   └── screenshots/
│
├── .gitignore
└── README.md
```

---

## 🗄️ Database Relationships

<div align="center">

<img src="docs/animations/database-architecture.gif" width="100%" alt="database-architecture.gif"/>

</div>

<details>
<summary>View detailed technical diagram</summary>

```mermaid
erDiagram
    USER ||--o| CANDIDATE_PROFILE : has
    USER ||--o| RECRUITER_PROFILE : has
    COMPANY o|--o{ RECRUITER_PROFILE : associates
    COMPANY ||--o{ JOB : offers
    USER ||--o{ JOB : posts
    CANDIDATE_PROFILE ||--o{ APPLICATION : submits
    JOB ||--o{ APPLICATION : receives
    CANDIDATE_PROFILE ||--o{ RESUME : uploads
    RESUME ||--o{ RESUME_ANALYSIS : generates
    JOB o|--o{ RESUME_ANALYSIS : evaluates
    CANDIDATE_PROFILE ||--o{ CANDIDATE_SKILL : contains
    SKILL ||--o{ CANDIDATE_SKILL : identifies
    JOB ||--o{ JOB_SKILL : requires
    SKILL ||--o{ JOB_SKILL : identifies
    CANDIDATE_PROFILE ||--o{ SAVED_JOB : saves
    JOB ||--o{ SAVED_JOB : references
```

</details>

---

## 🔌 REST API Reference

<details>
<summary><b>Authentication & Public APIs</b></summary>

<br/>

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/token/refresh/` | Refresh access token |
| GET | `/api/jobs/public/` | Discover active jobs |
| GET | `/api/jobs/public/{id}/` | Retrieve job details |
| POST | `/api/contact/` | Submit contact message |

</details>

<details>
<summary><b>Candidate APIs</b></summary>

<br/>

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/candidates/dashboard/` | Candidate dashboard |
| GET | `/api/candidates/saved-jobs/` | Retrieve saved jobs |
| POST | `/api/candidates/saved-jobs/` | Save job |
| DELETE | `/api/candidates/saved-jobs/{id}/` | Remove saved job by job ID |
| POST | `/api/applications/apply/` | Submit application |
| GET | `/api/applications/my-applications/dashboard/` | Application dashboard |

</details>

<details>
<summary><b>Recruiter & Matching APIs</b></summary>

<br/>

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/recruiters/dashboard/` | Recruitment statistics |
| GET | `/api/recruiters/profile/` | Recruiter profile |
| PATCH | `/api/recruiters/profile/` | Update profile |
| GET | `/api/recruiters/matching/jobs/` | Available matching jobs |
| GET | `/api/recruiters/matching/jobs/{id}/` | Matching report |
| GET | `/api/recruiters/matching/jobs/{id}/candidates/{candidate_id}/` | Candidate evaluation |

</details>

---

## 🔐 Security & Privacy

Security considerations implemented throughout the application include:

- JWT access and refresh tokens
- Role-based API permissions
- Protected application routes
- Recruiter-specific data ownership
- Candidate privacy validation
- Password hashing
- Server-side input validation
- CORS configuration
- Environment-based secrets
- Sensitive file exclusion
- Read-only candidate matching endpoints
- Production HTTPS configuration options

Candidate evaluation is designed around job-related evidence and manual recruitment review.

---

## 📊 Engineering & Performance

<div align="center">

| 319 | 55.6% | 26 |
|:---:|:---:|:---:|
| Backend Tests Passed | Main JS Bundle Reduction | Local Test Job Listings |

</div>

The frontend main JavaScript bundle was reduced from approximately **1,526.78 KB to 678.39 KB** through route-based lazy loading and code splitting during local development.

Additional engineering improvements include:

- Optimized public job search queries
- Database relationship optimization
- Public API pagination
- Request cancellation
- Reusable frontend components
- Structured service layers
- Loading skeletons
- Error and empty states
- Responsive layouts
- Reduced-motion support in selected interfaces

These measurements represent local development results, not production performance benchmarks.

---

## 🚀 Getting Started

### Prerequisites

Ensure the following are installed:

- Python
- Node.js and npm
- PostgreSQL
- Git
- Supabase project and storage bucket

### 1. Clone the Repository

Clone this repository using the GitHub **Code** button and navigate to the project directory.

### 2. Backend Setup

```powershell
python -m venv venv
venv\Scripts\Activate.ps1

cd backend
python -m pip install -r requirements.txt
```

### 3. Environment Configuration

Create `backend/.env`:

```env
DJANGO_SECRET_KEY=your_secret_key
DJANGO_DEBUG=True

DB_NAME=hiresmart
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432

SUPABASE_URL=your_supabase_url
SUPABASE_SECRET_KEY=your_supabase_secret
SUPABASE_BUCKET=your_bucket
```

Create the PostgreSQL database and configure the Supabase storage bucket before using the application.

### 4. Initialize Backend

```powershell
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### 5. Frontend Setup

Open another terminal from the repository root:

```powershell
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_APP_NAME=HireSmart
VITE_APP_VERSION=1.0.0
```

```powershell
npm run dev
```

### Application URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://127.0.0.1:8000 |
| Admin Panel | http://127.0.0.1:8000/admin/ |

---

## 🧪 Testing & Quality Assurance

### Backend

```powershell
cd backend
python manage.py check
python manage.py test
python -m pip check
```

### Frontend

```powershell
cd frontend
npm run build
npm audit --omit=dev
```

Automated tests cover authentication, permissions, resume analysis, job search, candidate features, recruiter features, matching, and contact submissions.

---

## 🗺️ Development Roadmap

- [x] Modular backend architecture
- [x] PostgreSQL database integration
- [x] JWT authentication
- [x] Candidate workspace
- [x] Resume storage and processing
- [x] Technical skill extraction
- [x] Resume-to-job matching
- [x] Skill gap analysis
- [x] Job recommendations
- [x] Recruiter dashboard
- [x] Recruiter professional profile
- [x] Explainable candidate matching
- [x] Public job discovery
- [x] Contact management
- [x] Frontend code splitting
- [x] Automated backend testing
- [ ] Complete recruiter management interfaces
- [ ] Interview scheduling
- [ ] Expanded candidate consent controls
- [ ] Advanced recruitment analytics
- [ ] CI/CD pipeline
- [ ] Production cloud deployment

---

## 📌 Project Status

HireSmart is an actively developed portfolio project.

Some recruiter management interfaces remain under development. Demo vacancies are fictional and intended for testing.

Production email configuration, deployment infrastructure, resume-sharing authorization, large-scale performance testing, and matching fairness evaluation require further work.

---

## 👨‍💻 Meet the Developer

<div align="center">

<img src="frontend/public/Rahul.png" width="150" alt="Developer Profile"/>

### Rahul Bhadekar

**Full Stack Developer**

Building intelligent applications at the intersection of software engineering, backend development, and modern web technologies.

<img src="https://skillicons.dev/icons?i=java,python,django,spring,react,postgres,mysql,git" alt="Developer Skills"/>

<br/><br/>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect_with_me-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/rahul-bhadekar/)

[![GitHub](https://img.shields.io/badge/GitHub-Explore_my_projects-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rahulbhadekar)

</div>

---

<div align="center">

## ⭐ Like This Project?

If HireSmart inspires you or helps you explore intelligent recruitment systems, consider giving this repository a star.

<br/>

**Learn. Build. Innovate. Repeat.**

Made with passion and continuous learning by **Rahul Bhadekar**

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2563EB,100:7C3AED&height=110&section=footer" alt="Footer"/>

</div>
