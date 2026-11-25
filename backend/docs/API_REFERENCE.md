# HireSmart Backend API Reference

Base URL: http://127.0.0.1:8000

Authentication: JWT Bearer Token for protected endpoints.

Total API Routes: 37

| Method | Endpoint | URL Name | View |
|---|---|---|---|
| POST | `/api/applications/apply/` | application-create | ApplicationCreateView |
| GET | `/api/applications/my-applications/` | candidate-my-applications | CandidateApplicationListView |
| GET | `/api/applications/my-applications/<int:pk>/` | candidate-application-detail | CandidateApplicationDetailView |
| DELETE | `/api/applications/my-applications/<int:pk>/withdraw/` | candidate-application-withdraw | CandidateApplicationWithdrawView |
| GET | `/api/applications/recruiter/` | recruiter-applications | RecruiterApplicationListView |
| GET | `/api/applications/recruiter/<int:pk>/` | recruiter-application-detail | RecruiterApplicationDetailView |
| PATCH | `/api/applications/recruiter/<int:pk>/status/` | recruiter-application-status-update | RecruiterApplicationStatusUpdateView |
| GET | `/api/auth/candidate/dashboard/` | candidate-dashboard | CandidateDashboardView |
| POST | `/api/auth/login/` | token_obtain_pair | TokenObtainPairView |
| GET | `/api/auth/me/` | current-user | CurrentUserProfileView |
| GET | `/api/auth/recruiter/dashboard/` | recruiter-dashboard | RecruiterDashboardView |
| POST | `/api/auth/register/candidate/` | candidate-register | CandidateRegistrationView |
| POST | `/api/auth/register/recruiter/` | recruiter-register | RecruiterRegistrationView |
| POST | `/api/auth/token/refresh/` | token_refresh | TokenRefreshView |
| GET, PATCH | `/api/candidates/profile/` | candidate-profile | CandidateProfileView |
| GET, POST | `/api/candidates/skills/` | candidate-skills | CandidateSkillListCreateView |
| GET, PATCH, DELETE | `/api/candidates/skills/<int:pk>/` | candidate-skill-detail | CandidateSkillDetailView |
| GET, POST | `/api/companies/` | company-list-create | CompanyListCreateView |
| GET, PATCH | `/api/companies/<int:pk>/` | company-detail | CompanyDetailView |
| GET, POST | `/api/jobs/` | job-list-create | JobListCreateView |
| POST | `/api/jobs/<int:job_id>/skills/` | job-skill-create | JobSkillCreateView |
| GET, PATCH, DELETE | `/api/jobs/<int:job_id>/skills/<int:pk>/` | job-skill-detail | JobSkillDetailView |
| GET, PATCH, DELETE | `/api/jobs/<int:pk>/` | job-detail | JobDetailView |
| GET, PATCH | `/api/recruiters/profile/` | recruiter-profile | RecruiterProfileView |
| GET, DELETE | `/api/resumes/<int:pk>/` | resume-detail | ResumeDetailView |
| GET | `/api/resumes/<int:pk>/analysis-history/` | resume-analysis-history | ResumeAnalysisHistoryView |
| GET, DELETE | `/api/resumes/<int:pk>/analysis-history/<int:analysis_id>/` | resume-analysis-detail | ResumeAnalysisDetailView |
| POST | `/api/resumes/<int:pk>/analyze-job/` | resume-analyze-job | ResumeJobAnalyzeView |
| POST | `/api/resumes/<int:pk>/analyze/` | resume-analyze | ResumeAnalyzeView |
| GET | `/api/resumes/<int:pk>/download/` | resume-download | ResumeDownloadView |
| GET | `/api/resumes/<int:pk>/improvement-suggestions/` | resume-improvement-suggestions | ResumeImprovementSuggestionsView |
| GET | `/api/resumes/<int:pk>/recommended-jobs/` | resume-recommended-jobs | RecommendedJobsView |
| PATCH | `/api/resumes/<int:pk>/set-primary/` | resume-set-primary | SetPrimaryResumeView |
| GET | `/api/resumes/dashboard/` | resume-dashboard | ResumeDashboardView |
| GET | `/api/resumes/my-resumes/` | resume-list | ResumeListView |
| GET | `/api/resumes/skill-gap/` | resume-skill-gap | ResumeSkillGapView |
| POST | `/api/resumes/upload/` | resume-upload | ResumeUploadView |