import { lazy } from 'react'

import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

// ==========================================
// Layouts
// ==========================================

import MainLayout from '@/layouts/MainLayout'
import CandidateLayout from '@/layouts/CandidateLayout'
import RecruiterLayout from '@/layouts/RecruiterLayout'

// ==========================================
// Protected Routes
// ==========================================

import ProtectedRoute from '@/routes/ProtectedRoute'

// ==========================================
// Public Pages
// ==========================================

import HomePage from '@/pages/public/HomePage'





// ==========================================
// Candidate Pages
// ==========================================

















// ==========================================
// Recruiter Pages
// ==========================================





// ==========================================
// Authentication Pages
// ==========================================




// ==========================================
// Error Pages
// ==========================================




// ==========================================
// Common Components
// ==========================================


import CandidatePlaceholderPage from '@/components/candidate/common/CandidatePlaceholderPage'
import RecruiterPlaceholderPage from '@/components/recruiter/common/RecruiterPlaceholderPage'

// ==========================================
// Development Test Pages
// ==========================================




// ==========================================
// Public Routes
// ==========================================



// ==========================================
// Application Routes
// ==========================================

// ==========================================
// Lazy Loaded Pages
// Step 266 - Route Based Code Splitting
// ==========================================
const FindJobsPage = lazy(() => import('@/pages/public/FindJobsPage'))

const JobDetailsPage = lazy(() => import('@/pages/public/JobDetailsPage'))

const AboutPage = lazy(() => import('@/pages/public/AboutPage'))

const ContactPage = lazy(() => import('@/pages/public/ContactPage'))

const CandidateDashboard = lazy(() => import('@/pages/candidate/CandidateDashboard'))

const CandidateProfile = lazy(() => import('@/pages/candidate/CandidateProfile'))

const CandidateSkills = lazy(() => import('@/pages/candidate/CandidateSkills'))

const CandidateEducation = lazy(() => import('@/pages/candidate/CandidateEducation'))

const CandidateExperience = lazy(() => import('@/pages/candidate/CandidateExperience'))

const CandidateResumes = lazy(() => import('@/pages/candidate/CandidateResumes'))

const CandidateResumeAnalysis = lazy(() => import('@/pages/candidate/CandidateResumeAnalysis'))

const CandidateJobMatchAnalysis = lazy(() => import('@/pages/candidate/CandidateJobMatchAnalysis'))

const CandidateSkillGapAnalysis = lazy(() => import('@/pages/candidate/CandidateSkillGapAnalysis'))

const CandidateJobRecommendations = lazy(() => import('@/pages/candidate/CandidateJobRecommendations'))

const CandidateResumeImprovements = lazy(() => import('@/pages/candidate/CandidateResumeImprovements'))

const CandidateSavedJobs = lazy(() => import('@/pages/candidate/CandidateSavedJobs'))

const CandidateApplications = lazy(() => import('@/pages/candidate/CandidateApplications'))

const CandidateNotifications = lazy(() => import('@/pages/candidate/CandidateNotifications'))

const CandidateSettings = lazy(() => import('@/pages/candidate/CandidateSettings'))

const RecruiterDashboard = lazy(() => import('@/pages/recruiter/RecruiterDashboard'))

const RecruiterProfile = lazy(() => import('@/pages/recruiter/RecruiterProfile'))

const RecruiterCandidateMatching = lazy(() => import('@/pages/recruiter/RecruiterCandidateMatching'))

const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))

const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'))

const NotFoundPage = lazy(() => import('@/pages/errors/NotFoundPage'))

const ForbiddenPage = lazy(() => import('@/pages/errors/ForbiddenPage'))

const ApiTestPage = lazy(() => import('@/pages/public/ApiTestPage'))

const AuthTestPage = lazy(() => import('@/pages/public/AuthTestPage'))
function AppRoutes() {
  return (
    <Routes>

      {/* =====================================
          Global Website Layout
      ====================================== */}

      <Route element={<MainLayout />}>

        <Route
          path="/"
          element={<HomePage />}
        />

        {/* Find Jobs - Step 263 */}
        <Route
          path="/jobs"
          element={<FindJobsPage />}
        />
        {/* Job Details - Step 263 */}
        <Route
          path="/jobs/:id"
          element={<JobDetailsPage />}
        />
        {/* About Us - Step 264 */}
        <Route
          path="/about"
          element={<AboutPage />}
        />
        <Route
          path="/contact"
          element={<ContactPage />}
        />

      </Route>


      {/* =====================================
          Protected Recruiter Workspace
          Step 252
      ====================================== */}

      <Route
        element={
          <ProtectedRoute
            allowedRoles={['RECRUITER']}
          />
        }
      >

        <Route
          path="/recruiter"
          element={<RecruiterLayout />}
        >

          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />


          {/* =====================================
              Recruiter Dashboard
              Step 253 - Completed
          ====================================== */}

          <Route
            path="dashboard"
            element={<RecruiterDashboard />}
          />


          {/* =====================================
              Recruiter Professional Profile
              Step 254 - Completed
          ====================================== */}

          <Route
            path="profile"
            element={<RecruiterProfile />}
          />


          {/* =====================================
              Company Management
              Step 255 - Pending
          ====================================== */}

          <Route
            path="company"
            element={<RecruiterPlaceholderPage />}
          />


          {/* =====================================
              Post a Job
              Step 256 - Pending
          ====================================== */}

          <Route
            path="post-job"
            element={<RecruiterPlaceholderPage />}
          />


          {/* =====================================
              Manage Jobs
              Step 257 - Pending
          ====================================== */}

          <Route
            path="jobs"
            element={<RecruiterPlaceholderPage />}
          />


          {/* =====================================
              Manage Applications
              Step 258 - Pending
          ====================================== */}

          <Route
            path="applications"
            element={<RecruiterPlaceholderPage />}
          />


          {/* =====================================
              AI Candidate Matching
              Step 259 - Integrated
          ====================================== */}

          <Route
            path="candidate-matching"
            element={<RecruiterCandidateMatching />}
          />


          {/* =====================================
              Shortlisted Candidates
              Step 260 - Pending
          ====================================== */}

          <Route
            path="shortlisted"
            element={<RecruiterPlaceholderPage />}
          />


          {/* =====================================
              Recruiter Notifications
              Step 261 - Pending
          ====================================== */}

          <Route
            path="notifications"
            element={<RecruiterPlaceholderPage />}
          />


          {/* =====================================
              Recruiter Settings
              Step 262 - Pending
          ====================================== */}

          <Route
            path="settings"
            element={<RecruiterPlaceholderPage />}
          />


          {/* Unknown Recruiter Workspace Page */}

          <Route
            path="*"
            element={
              <RecruiterPlaceholderPage
                notFound
              />
            }
          />

        </Route>

      </Route>


      {/* =====================================
          Protected Candidate Workspace
      ====================================== */}

      <Route
        element={
          <ProtectedRoute
            allowedRoles={['CANDIDATE']}
          />
        }
      >

        <Route
          path="/candidate"
          element={<CandidateLayout />}
        >

          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />


          {/* =====================================
              Candidate Dashboard
              Step 237 - Completed
          ====================================== */}

          <Route
            path="dashboard"
            element={<CandidateDashboard />}
          />


          {/* =====================================
              Candidate Professional Profile
              Step 238 - Completed
          ====================================== */}

          <Route
            path="profile"
            element={<CandidateProfile />}
          />


          {/* =====================================
              Candidate Skills Management
              Step 239 - Completed
          ====================================== */}

          <Route
            path="skills"
            element={<CandidateSkills />}
          />


          {/* =====================================
              Candidate Education Management
              Step 240 - Completed
          ====================================== */}

          <Route
            path="education"
            element={<CandidateEducation />}
          />


          {/* =====================================
              Candidate Experience Management
              Step 241 - Completed
          ====================================== */}

          <Route
            path="experience"
            element={<CandidateExperience />}
          />


          {/* =====================================
              Candidate Resume Management
              Step 242 - Completed
          ====================================== */}

          <Route
            path="resumes"
            element={<CandidateResumes />}
          />


          {/* =====================================
              Candidate Resume Analysis
              Step 243 - Completed
          ====================================== */}

          <Route
            path="resume-analysis"
            element={<CandidateResumeAnalysis />}
          />


          {/* =====================================
              Candidate Job Match Analysis
              Step 244 - Completed
          ====================================== */}

          <Route
            path="job-match"
            element={<CandidateJobMatchAnalysis />}
          />


          {/* =====================================
              Candidate Skill Gap Analysis
              Step 245 - Completed
          ====================================== */}

          <Route
            path="skill-gap"
            element={<CandidateSkillGapAnalysis />}
          />


          {/* =====================================
              Candidate Job Recommendations
              Step 246 - Completed
          ====================================== */}

          <Route
            path="recommendations"
            element={<CandidateJobRecommendations />}
          />


          {/* =====================================
              Candidate Resume Improvements
              Step 247 - Completed
          ====================================== */}

          <Route
            path="improvements"
            element={<CandidateResumeImprovements />}
          />


          {/* =====================================
              Candidate Saved Jobs
              Step 248 - Completed
          ====================================== */}

          <Route
            path="saved-jobs"
            element={<CandidateSavedJobs />}
          />


          {/* =====================================
              Candidate My Applications
              Step 249 - Completed
          ====================================== */}

          <Route
            path="applications"
            element={<CandidateApplications />}
          />


          {/* =====================================
              Candidate Notifications
              Step 250 - Completed
          ====================================== */}

          <Route
            path="notifications"
            element={<CandidateNotifications />}
          />


          {/* =====================================
              Candidate Settings
              Step 251 - Completed
          ====================================== */}

          <Route
            path="settings"
            element={<CandidateSettings />}
          />


          {/* Unknown Candidate Workspace Page */}

          <Route
            path="*"
            element={
              <CandidatePlaceholderPage
                title="Workspace Page Not Found"
                description="The requested candidate workspace page does not exist."
                notFound
              />
            }
          />

        </Route>

      </Route>


      {/* =====================================
          Standalone Authentication Pages
      ====================================== */}

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/register"
        element={<RegisterPage />}
      />


      {/* =====================================
          Development-Only Testing Routes
      ====================================== */}

      {import.meta.env.DEV && (
        <>
          <Route
            path="/api-test"
            element={<ApiTestPage />}
          />

          <Route
            path="/auth-test"
            element={<AuthTestPage />}
          />
        </>
      )}


      {/* =====================================
          Forbidden Page
      ====================================== */}

      <Route
        path="/403"
        element={<ForbiddenPage />}
      />


      {/* =====================================
          Not Found Page
      ====================================== */}

      <Route
        path="*"
        element={<NotFoundPage />}
      />

    </Routes>
  )
}

export default AppRoutes
