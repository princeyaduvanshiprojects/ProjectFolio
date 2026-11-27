import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { ExplorePage } from './pages/ExplorePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage, SignupPage } from './pages/AuthPages';
import { DashboardPage } from './pages/DashboardPage';
import { HowItWorksPage, StaticPolicyPage } from './pages/InfoPages';

export function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:slug" element={<CategoriesPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/u/:username" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route
              path="/about"
              element={
                <StaticPolicyPage
                  title="About ProjectFolio"
                  subtitle="A centralized project discovery and contributor recognition ecosystem built exclusively for engineering and technology students."
                  sections={[
                    {
                      heading: 'Our Mission',
                      body: 'Students build extraordinary systems across hackathons, capstones, and research labs that too often disappear after semester grading. ProjectFolio gives every build a permanent, structured technical showcase.',
                    },
                    {
                      heading: 'Why We Exist',
                      body: 'General social networks prioritize follower counts, while code hosts focus only on raw repositories. ProjectFolio puts documented engineering work, team attribution, and constructive peer review at the center.',
                    },
                  ]}
                />
              }
            />
            <Route
              path="/guidelines"
              element={
                <StaticPolicyPage
                  title="Community Guidelines"
                  subtitle="Standards that keep ProjectFolio credible, constructive, and student-focused."
                  sections={[
                    {
                      heading: 'Authentic Attribution',
                      body: 'Only invite contributors who genuinely participated in the build, and only accept invitations for work you contributed to.',
                    },
                    {
                      heading: 'Constructive Technical Reviews',
                      body: 'Critique architecture, documentation, and implementation thoughtfully. Harassment, spam, or fabricated reviews are subject to moderation.',
                    },
                  ]}
                />
              }
            />
            <Route
              path="/privacy"
              element={
                <StaticPolicyPage
                  title="Privacy Policy"
                  subtitle="How ProjectFolio handles student profiles, private projects, and bookmarks."
                  sections={[
                    {
                      heading: 'Private Controls',
                      body: 'Private profiles, private projects, pending contributor invitations, and saved bookmarks are never exposed publicly.',
                    },
                    {
                      heading: 'Analytics Privacy',
                      body: 'Project view statistics aggregate counts without exposing personal visitor identities.',
                    },
                  ]}
                />
              }
            />
            <Route
              path="/terms"
              element={
                <StaticPolicyPage
                  title="Terms & Conditions"
                  subtitle="Platform eligibility and intellectual property principles."
                  sections={[
                    {
                      heading: 'Student Eligibility',
                      body: 'ProjectFolio is intended exclusively for students currently enrolled in or graduated from recognized engineering and technology programs.',
                    },
                    {
                      heading: 'Your Work Remains Yours',
                      body: 'Creators retain full ownership of the code, hardware designs, documentation, and research they showcase on ProjectFolio.',
                    },
                  ]}
                />
              }
            />
            <Route
              path="/contact"
              element={
                <StaticPolicyPage
                  title="Contact ProjectFolio"
                  subtitle="Questions about student eligibility, campus chapters, or moderation."
                  sections={[
                    {
                      heading: 'Student Community Support',
                      body: 'Reach our team for campus showcase partnerships, degree eligibility requests, or technical feedback on ProjectFolio.',
                    },
                  ]}
                />
              }
            />
          </Routes>
        </Layout>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
