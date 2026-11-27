import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Bell,
  Bookmark,
  Check,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectStatus, ProjectType, ProjectVisibility } from '../types/projectfolio';

type DashboardTab =
  | 'overview'
  | 'projects'
  | 'new'
  | 'edit'
  | 'contributions'
  | 'bookmarks'
  | 'notifications'
  | 'settings';

const PROJECT_TYPES: ProjectType[] = [
  'Academic Project',
  'Mini Project',
  'Major Project',
  'Hackathon Project',
  'Ideathon Project',
  'Research Project',
  'Personal Project',
  'Startup Prototype',
  'Open Source Project',
  'Team Project',
];

const PROJECT_STATUSES: ProjectStatus[] = [
  'Idea',
  'In Development',
  'Prototype',
  'Completed',
  'Looking for Contributors',
  'Open Source',
  'Archived',
];

export function DashboardPage() {
  const {
    currentUser,
    categories,
    projects,
    contributors,
    notifications,
    theme,
    toggleTheme,
    logout,
    createOrUpdateProject,
    deleteProject,
    respondToInvitation,
    removeContribution,
    markNotificationRead,
    markAllNotificationsRead,
    updateProfile,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialTab = (searchParams.get('tab') as DashboardTab) || 'overview';
  const editProjectId = searchParams.get('projectId') || undefined;
  const [activeTab, setActiveTab] = useState<DashboardTab>(initialTab);

  useEffect(() => {
    const paramTab = searchParams.get('tab') as DashboardTab | null;
    if (paramTab) setActiveTab(paramTab);
  }, [searchParams]);

  const editingProject = useMemo(
    () => (editProjectId ? projects.find((p) => p.id === editProjectId) : undefined),
    [editProjectId, projects]
  );

  // Project Form State
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [proposedSolution, setProposedSolution] = useState('');
  const [howItWorks, setHowItWorks] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [academicContext, setAcademicContext] = useState('');
  const [participationAchievements, setParticipationAchievements] = useState('');
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug ?? 'ai-machine-learning');
  const [projectType, setProjectType] = useState<ProjectType>('Academic Project');
  const [status, setStatus] = useState<ProjectStatus>('Completed');
  const [visibility, setVisibility] = useState<ProjectVisibility>('Public');
  const [techInput, setTechInput] = useState('');
  const [langInput, setLangInput] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [documentationUrl, setDocumentationUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab === 'edit' && editingProject) {
      setTitle(editingProject.title);
      setTagline(editingProject.tagline);
      setDescription(editingProject.description);
      setProblemStatement(editingProject.problemStatement);
      setProposedSolution(editingProject.proposedSolution);
      setHowItWorks(editingProject.howItWorks);
      setTargetAudience(editingProject.targetAudience);
      setAcademicContext(editingProject.academicContext ?? '');
      setParticipationAchievements(editingProject.participationAchievements ?? '');
      setCategorySlug(editingProject.categorySlug);
      setProjectType(editingProject.projectType);
      setStatus(editingProject.status);
      setVisibility(editingProject.visibility);
      setTechInput(editingProject.technologies.join(', '));
      setLangInput(editingProject.languages.join(', '));
      setGithubUrl(editingProject.githubUrl ?? '');
      setDemoUrl(editingProject.demoUrl ?? '');
      setDocumentationUrl(editingProject.documentationUrl ?? '');
    } else if (activeTab === 'new') {
      setTitle('');
      setTagline('');
      setDescription('');
      setProblemStatement('');
      setProposedSolution('');
      setHowItWorks('');
      setTargetAudience('');
      setAcademicContext('');
      setParticipationAchievements('');
      setCategorySlug(categories[0]?.slug ?? 'ai-machine-learning');
      setProjectType('Academic Project');
      setStatus('Prototype');
      setVisibility('Public');
      setTechInput('');
      setLangInput('');
      setGithubUrl('');
      setDemoUrl('');
      setDocumentationUrl('');
    }
  }, [activeTab, editingProject, categories]);

  // Settings Form State
  const [settingsHeadline, setSettingsHeadline] = useState(currentUser?.headline ?? '');
  const [settingsBio, setSettingsBio] = useState(currentUser?.bio ?? '');
  const [settingsSkills, setSettingsSkills] = useState(currentUser?.skills.join(', ') ?? '');
  const [settingsGithub, setSettingsGithub] = useState(currentUser?.githubUrl ?? '');
  const [settingsLinkedin, setSettingsLinkedin] = useState(currentUser?.linkedinUrl ?? '');
  const [settingsVisibility, setSettingsVisibility] = useState<'Public' | 'Private'>(
    currentUser?.visibility ?? 'Public'
  );

  useEffect(() => {
    if (currentUser) {
      setSettingsHeadline(currentUser.headline);
      setSettingsBio(currentUser.bio);
      setSettingsSkills(currentUser.skills.join(', '));
      setSettingsGithub(currentUser.githubUrl ?? '');
      setSettingsLinkedin(currentUser.linkedinUrl ?? '');
      setSettingsVisibility(currentUser.visibility);
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Student Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
          Sign in with an engineering student account to publish projects, respond to contributor invitations, and view saved bookmarks.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/login"
            className="rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="rounded-lg border border-slate-300 dark:border-[#263244] px-5 py-2.5 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]"
          >
            Register
          </Link>
        </div>
      </div>
    );
  }

  const switchTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const myProjects = projects.filter((p) => p.ownerId === currentUser.id);
  const myPublished = myProjects.filter((p) => !p.isDraft && p.status !== 'Archived');
  const myDrafts = myProjects.filter((p) => p.isDraft);
  const myBookmarks = projects.filter((p) => p.bookmarkedUserIds.includes(currentUser.id));
  const myInvites = contributors.filter((c) => c.userId === currentUser.id);
  const pendingInvites = myInvites.filter((c) => c.status === 'pending');
  const acceptedContribs = myInvites.filter((c) => c.status === 'accepted');
  const myNotifications = notifications.filter((n) => n.recipientId === currentUser.id);
  const unreadNotifs = myNotifications.filter((n) => !n.isRead).length;

  const totalViews = myProjects.reduce((sum, p) => sum + p.viewsCount, 0);
  const totalLikes = myProjects.reduce((sum, p) => sum + p.likesUserIds.length, 0);

  const completionFields = [
    Boolean(currentUser.headline),
    Boolean(currentUser.bio),
    currentUser.skills.length > 0,
    Boolean(currentUser.institution),
    Boolean(currentUser.githubUrl || currentUser.linkedinUrl || currentUser.websiteUrl),
  ];
  const completionPct = Math.round(
    (completionFields.filter(Boolean).length / completionFields.length) * 100
  );

  const handleSaveProject = (asDraft: boolean) => {
    setFormError(null);
    if (!title.trim() || !tagline.trim() || !description.trim()) {
      setFormError('Please provide a project title, short tagline, and description.');
      return;
    }

    const res = createOrUpdateProject(
      {
        title: title.trim(),
        slug: '',
        tagline: tagline.trim(),
        description: description.trim(),
        problemStatement: problemStatement.trim() || 'Problem context documented in overview.',
        proposedSolution: proposedSolution.trim() || 'Solution documented in overview.',
        howItWorks: howItWorks.trim() || 'Architecture details documented in overview.',
        targetAudience: targetAudience.trim() || 'Engineering students and researchers.',
        academicContext: academicContext.trim() || undefined,
        participationAchievements: participationAchievements.trim() || undefined,
        categorySlug,
        projectType,
        status,
        visibility,
        isDraft: asDraft,
        schematicVariant: 'neural',
        technologies: techInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        languages: langInput
          .split(',')
          .map((l) => l.trim())
          .filter(Boolean),
        githubUrl: githubUrl.trim() || undefined,
        demoUrl: demoUrl.trim() || undefined,
        documentationUrl: documentationUrl.trim() || undefined,
      },
      activeTab === 'edit' && editingProject ? editingProject.id : undefined
    );

    if (!res.ok) {
      setFormError(res.error ?? 'Could not save project.');
      return;
    }

    if (!asDraft && res.slug) {
      navigate(`/projects/${res.slug}`);
    } else {
      switchTab('projects');
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(currentUser.id, {
      headline: settingsHeadline.trim(),
      bio: settingsBio.trim(),
      skills: settingsSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      githubUrl: settingsGithub.trim() || undefined,
      linkedinUrl: settingsLinkedin.trim() || undefined,
      visibility: settingsVisibility,
    });
  };

  const navItems: Array<{ id: DashboardTab; label: string; icon: React.ReactNode; badge?: number }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'projects', label: 'My Projects', icon: <FolderKanban className="h-4 w-4" />, badge: myProjects.length },
    { id: 'new', label: 'Publish Project', icon: <Plus className="h-4 w-4" /> },
    {
      id: 'contributions',
      label: 'Contributions',
      icon: <Users className="h-4 w-4" />,
      badge: pendingInvites.length || undefined,
    },
    { id: 'bookmarks', label: 'Saved Projects', icon: <Bookmark className="h-4 w-4" /> },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: <Bell className="h-4 w-4" />,
      badge: unreadNotifs || undefined,
    },
    { id: 'settings', label: 'Profile Settings', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-4">
            <div className="px-2 pb-4 border-b border-slate-200 dark:border-[#263244]">
              <div className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC] truncate">
                {currentUser.fullName}
              </div>
              <Link
                to={`/u/${currentUser.username}`}
                className="text-xs text-[#6366F1] dark:text-[#38BDF8] hover:underline"
              >
                @{currentUser.username} · View Public Profile
              </Link>
            </div>

            <nav className="mt-3 space-y-1" aria-label="Dashboard navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    activeTab === item.id || (activeTab === 'edit' && item.id === 'projects')
                      ? 'bg-[#6366F1] text-white'
                      : 'text-slate-700 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#111827] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="font-mono text-[11px] opacity-90 tabular-nums">{item.badge}</span>
                  )}
                </button>
              ))}
            </nav>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-[#263244]">
              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-rose-500 hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      Welcome back, {currentUser.fullName.split(' ')[0]}
                    </h1>
                    <p className="mt-1 text-sm text-slate-600 dark:text-[#94A3B8]">
                      {currentUser.qualification} · {currentUser.institution}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchTab('new')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5558E6] whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Publish New Project</span>
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-[#263244] grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
                  <div>
                    <div className="font-mono text-2xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {myPublished.length}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Published Projects</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {acceptedContribs.length}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Contributions</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {totalViews}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Project Views</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {totalLikes}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Total Likes</div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6">
                <div className="flex items-center justify-between text-xs font-medium mb-2">
                  <span className="text-slate-700 dark:text-[#F8FAFC]">Profile Completion</span>
                  <span className="font-mono text-[#6366F1] dark:text-[#38BDF8] tabular-nums">
                    {completionPct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-[#0B1020] overflow-hidden">
                  <div
                    className="h-full bg-[#6366F1] transition-all"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
                {pendingInvites.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-[#263244] flex items-center justify-between">
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      You have {pendingInvites.length} pending contributor invitation(s).
                    </span>
                    <button
                      type="button"
                      onClick={() => switchTab('contributions')}
                      className="text-xs font-semibold text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                    >
                      Review invitations →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  My Projects
                </h1>
                <button
                  type="button"
                  onClick={() => switchTab('new')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>New Project</span>
                </button>
              </div>

              {myProjects.length > 0 ? (
                <div className="space-y-4">
                  {myProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500 dark:text-[#94A3B8] flex items-center gap-2">
                          <span className="font-medium text-[#6366F1] dark:text-[#38BDF8]">
                            {proj.isDraft ? 'Draft' : proj.visibility}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{proj.status}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{proj.viewsCount} views</span>
                        </div>
                        <Link
                          to={`/projects/${proj.slug}`}
                          className="mt-1 block font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] hover:underline truncate"
                        >
                          {proj.title}
                        </Link>
                        <p className="mt-1 text-xs text-slate-600 dark:text-[#94A3B8] line-clamp-1">
                          {proj.tagline}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setSearchParams({ tab: 'edit', projectId: proj.id })
                          }
                          className="rounded-lg border border-slate-300 dark:border-[#263244] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-[#F8FAFC] hover:border-[#6366F1]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProject(proj.id)}
                          aria-label={`Delete ${proj.title}`}
                          className="rounded-lg border border-rose-500/30 p-1.5 text-rose-500 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-10 text-center">
                  <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
                    You haven&apos;t added any projects yet. Drafts ({myDrafts.length}) and published builds will appear here.
                  </p>
                </div>
              )}
            </div>
          )}

          {(activeTab === 'new' || activeTab === 'edit') && (
            <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6 sm:p-8">
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                {activeTab === 'edit' ? 'Edit Project' : 'Showcase a Project'}
              </h1>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-[#94A3B8]">
                Document your build thoroughly. GitHub repositories and live demos are optional—hardware, research, and private builds are welcome.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Solar-Powered Smart Irrigation Mesh Node"
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Short Tagline *
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="One crisp sentence summarizing what you built and why it matters."
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Project Description *
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the project scope, engineering choices, and outcomes..."
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Problem Statement
                    </label>
                    <textarea
                      rows={3}
                      value={problemStatement}
                      onChange={(e) => setProblemStatement(e.target.value)}
                      placeholder="What gap or engineering problem does this solve?"
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Proposed Solution
                    </label>
                    <textarea
                      rows={3}
                      value={proposedSolution}
                      onChange={(e) => setProposedSolution(e.target.value)}
                      placeholder="How does your design address the problem?"
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    How It Works
                  </label>
                  <textarea
                    rows={3}
                    value={howItWorks}
                    onChange={(e) => setHowItWorks(e.target.value)}
                    placeholder="Explain system architecture, data flow, hardware interfaces, or algorithms..."
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Category
                    </label>
                    <select
                      value={categorySlug}
                      onChange={(e) => setCategorySlug(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Project Type
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value as ProjectType)}
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                    >
                      {PROJECT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Visibility
                    </label>
                    <select
                      value={visibility}
                      onChange={(e) => setVisibility(e.target.value as ProjectVisibility)}
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                    >
                      <option value="Public">Public</option>
                      <option value="Unlisted">Unlisted (Link only)</option>
                      <option value="Private">Private</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Technologies & Tools (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      placeholder="React, PyTorch, ESP32, KiCad"
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Programming Languages (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={langInput}
                      onChange={(e) => setLangInput(e.target.value)}
                      placeholder="TypeScript, Python, C++"
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Academic Context (Optional)
                    </label>
                    <input
                      type="text"
                      value={academicContext}
                      onChange={(e) => setAcademicContext(e.target.value)}
                      placeholder="e.g. Semester 6 Mini Project"
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Participation & Achievements (Optional)
                    </label>
                    <input
                      type="text"
                      value={participationAchievements}
                      onChange={(e) => setParticipationAchievements(e.target.value)}
                      placeholder="e.g. Finalist at Campus Hackathon 2026"
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      GitHub URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/..."
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Live Demo URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={demoUrl}
                      onChange={(e) => setDemoUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Docs URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={documentationUrl}
                      onChange={(e) => setDocumentationUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                </div>

                {formError && <p className="text-xs text-rose-500">{formError}</p>}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSaveProject(false)}
                    className="rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5558E6]"
                  >
                    {activeTab === 'edit' ? 'Save & Publish' : 'Publish Project'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveProject(true)}
                    className="rounded-lg border border-slate-300 dark:border-[#263244] px-5 py-2.5 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]"
                  >
                    Save as Draft
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contributions' && (
            <div className="space-y-8">
              <div>
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Contributor Recognition
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#94A3B8]">
                  Pending invitations stay private until you accept them.
                </p>
              </div>

              <section className="space-y-3">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Pending Invitations ({pendingInvites.length})
                </h2>
                {pendingInvites.length > 0 ? (
                  pendingInvites.map((inv) => {
                    const proj = projects.find((p) => p.id === inv.projectId);
                    if (!proj) return null;
                    return (
                      <div
                        key={inv.id}
                        className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="text-xs font-medium text-amber-500">
                            Invited as {inv.role}
                          </div>
                          <Link
                            to={`/projects/${proj.slug}`}
                            className="mt-1 block font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC] hover:underline"
                          >
                            {proj.title}
                          </Link>
                          <p className="mt-1 text-xs text-slate-600 dark:text-[#94A3B8]">
                            {inv.contributionDescription}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => respondToInvitation(inv.id, 'accepted')}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#22C55E] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Accept</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => respondToInvitation(inv.id, 'declined')}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-[#263244] px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-[#F8FAFC]"
                          >
                            <X className="h-3.5 w-3.5" />
                            <span>Decline</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
                    No pending contributor invitations.
                  </p>
                )}
              </section>

              <section className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#263244]">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Accepted Contributions ({acceptedContribs.length})
                </h2>
                {acceptedContribs.length > 0 ? (
                  acceptedContribs.map((c) => {
                    const proj = projects.find((p) => p.id === c.projectId);
                    if (!proj) return null;
                    return (
                      <div
                        key={c.id}
                        className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="text-xs font-medium text-[#6366F1] dark:text-[#38BDF8]">
                            {c.role}
                          </div>
                          <Link
                            to={`/projects/${proj.slug}`}
                            className="mt-1 block font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC] hover:underline"
                          >
                            {proj.title}
                          </Link>
                          <p className="mt-1 text-xs text-slate-600 dark:text-[#94A3B8]">
                            {c.contributionDescription}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeContribution(c.id)}
                          className="text-xs text-rose-500 hover:underline shrink-0"
                        >
                          Leave Project Credit
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
                    You haven&apos;t accepted any contributor attributions yet.
                  </p>
                )}
              </section>
            </div>
          )}

          {activeTab === 'bookmarks' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Saved Projects
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#94A3B8]">
                  Bookmarks are private and visible only to you.
                </p>
              </div>
              {myBookmarks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myBookmarks.map((proj) => (
                    <ProjectCard key={proj.id} project={proj} />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-10 text-center">
                  <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
                    No bookmarked projects yet. Explore projects and click Save to keep them here.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Notifications
                </h1>
                {unreadNotifs > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-semibold text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              {myNotifications.length > 0 ? (
                <div className="space-y-3">
                  {myNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-xl border p-4 flex items-start justify-between gap-4 ${
                        n.isRead
                          ? 'border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32]'
                          : 'border-[#6366F1]/50 bg-[#6366F1]/5 dark:bg-[#6366F1]/10'
                      }`}
                    >
                      <div>
                        <p className="text-sm text-slate-900 dark:text-[#F8FAFC]">{n.message}</p>
                        <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500 dark:text-[#94A3B8]">
                          <span>{new Date(n.createdAt).toLocaleDateString()}</span>
                          <Link
                            to={n.linkTo}
                            onClick={() => markNotificationRead(n.id)}
                            className="text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                          >
                            Open →
                          </Link>
                        </div>
                      </div>
                      {!n.isRead && (
                        <button
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white shrink-0"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 dark:text-[#94A3B8]">No notifications yet.</p>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Profile & Preferences
                </h1>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="rounded-lg border border-slate-300 dark:border-[#263244] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-[#F8FAFC]"
                >
                  Theme: {theme === 'dark' ? 'Dark' : 'Light'}
                </button>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Professional Headline
                  </label>
                  <input
                    type="text"
                    value={settingsHeadline}
                    onChange={(e) => setSettingsHeadline(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Short Biography
                  </label>
                  <textarea
                    rows={3}
                    value={settingsBio}
                    onChange={(e) => setSettingsBio(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Technical Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={settingsSkills}
                    onChange={(e) => setSettingsSkills(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={settingsGithub}
                      onChange={(e) => setSettingsGithub(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={settingsLinkedin}
                      onChange={(e) => setSettingsLinkedin(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Profile Visibility
                  </label>
                  <select
                    value={settingsVisibility}
                    onChange={(e) => setSettingsVisibility(e.target.value as 'Public' | 'Private')}
                    className="w-full sm:w-64 rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                  >
                    <option value="Public">Public (Discoverable)</option>
                    <option value="Private">Private (Hidden from discovery)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5558E6]"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
