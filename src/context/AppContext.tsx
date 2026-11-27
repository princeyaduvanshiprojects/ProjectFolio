import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CATEGORIES,
  INITIAL_COMMENTS,
  INITIAL_CONTRIBUTORS,
  INITIAL_FOLLOWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROJECTS,
  INITIAL_PROFILES,
  INITIAL_REVIEWS,
} from '../data/seedData';
import {
  AcademicQualification,
  ContributorRole,
  NotificationItem,
  Project,
  ProjectCategory,
  ProjectComment,
  ProjectContributor,
  ProjectReview,
  ReviewRatings,
  StudentProfile,
} from '../types/projectfolio';

interface PersistedState {
  profiles: StudentProfile[];
  projects: Project[];
  contributors: ProjectContributor[];
  reviews: ProjectReview[];
  comments: ProjectComment[];
  notifications: NotificationItem[];
  follows: Array<{ followerId: string; followingId: string }>;
  currentUserId: string | null;
  theme: 'dark' | 'light';
}

const STORAGE_KEY = 'projectfolio_state_v1';

const defaultState: PersistedState = {
  profiles: INITIAL_PROFILES,
  projects: INITIAL_PROJECTS,
  contributors: INITIAL_CONTRIBUTORS,
  reviews: INITIAL_REVIEWS,
  comments: INITIAL_COMMENTS,
  notifications: INITIAL_NOTIFICATIONS,
  follows: INITIAL_FOLLOWS,
  currentUserId: 'user-aarav',
  theme: 'dark',
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      profiles: parsed.profiles?.length ? parsed.profiles : INITIAL_PROFILES,
      projects: parsed.projects?.length ? parsed.projects : INITIAL_PROJECTS,
      contributors: parsed.contributors ?? INITIAL_CONTRIBUTORS,
      reviews: parsed.reviews ?? INITIAL_REVIEWS,
      comments: parsed.comments ?? INITIAL_COMMENTS,
      notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
      follows: parsed.follows ?? INITIAL_FOLLOWS,
      currentUserId: parsed.currentUserId !== undefined ? parsed.currentUserId : 'user-aarav',
      theme: parsed.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return defaultState;
  }
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  username: string;
  qualification: AcademicQualification;
  institution: string;
  specialization: string;
  academicYear: string;
  graduationYear: number;
  headline: string;
}

interface AppContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  categories: ProjectCategory[];
  profiles: StudentProfile[];
  projects: Project[];
  contributors: ProjectContributor[];
  reviews: ProjectReview[];
  comments: ProjectComment[];
  notifications: NotificationItem[];
  follows: Array<{ followerId: string; followingId: string }>;
  currentUser: StudentProfile | null;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  loginAsDemoUser: (userId: string) => void;
  loginByEmail: (email: string) => boolean;
  registerStudent: (payload: RegisterPayload) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (userId: string, patch: Partial<StudentProfile>) => void;
  toggleLike: (projectId: string) => void;
  toggleBookmark: (projectId: string) => void;
  toggleFollow: (targetUserId: string) => void;
  incrementProjectView: (projectId: string) => void;
  createOrUpdateProject: (
    projectData: Omit<
      Project,
      'id' | 'ownerId' | 'viewsCount' | 'likesUserIds' | 'bookmarkedUserIds' | 'publishedAt' | 'updatedAt'
    >,
    existingId?: string
  ) => { ok: boolean; slug?: string; error?: string };
  deleteProject: (projectId: string) => void;
  inviteContributor: (
    projectId: string,
    identifier: string,
    role: ContributorRole,
    contributionDescription: string
  ) => { ok: boolean; error?: string };
  respondToInvitation: (contributorId: string, decision: 'accepted' | 'declined') => void;
  removeContribution: (contributorId: string) => void;
  submitReview: (
    projectId: string,
    reviewType: 'technical' | 'community',
    criteria: ReviewRatings,
    feedback: string
  ) => { ok: boolean; error?: string };
  deleteReview: (reviewId: string) => void;
  addComment: (projectId: string, content: string, parentId?: string) => void;
  deleteComment: (commentId: string) => void;
  markNotificationRead: (notifId: string) => void;
  markAllNotificationsRead: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in ephemeral environments
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const currentUser = useMemo(
    () => state.profiles.find((p) => p.id === state.currentUserId) ?? null,
    [state.profiles, state.currentUserId]
  );

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const loginAsDemoUser = (userId: string) => {
    const found = state.profiles.find((p) => p.id === userId);
    if (!found) return;
    setState((prev) => ({ ...prev, currentUserId: userId }));
    showToast(`Signed in as ${found.fullName}`);
  };

  const loginByEmail = (email: string): boolean => {
    const normalized = email.trim().toLowerCase();
    const found = state.profiles.find(
      (p) => p.email.toLowerCase() === normalized || p.username.toLowerCase() === normalized
    );
    if (!found) return false;
    setState((prev) => ({ ...prev, currentUserId: found.id }));
    showToast(`Welcome back, ${found.fullName}`);
    return true;
  };

  const registerStudent = (payload: RegisterPayload) => {
    const cleanUsername = payload.username.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    if (cleanUsername.length < 3) {
      return { ok: false, error: 'Username must be at least 3 characters (letters, numbers, - or _).' };
    }
    if (state.profiles.some((p) => p.username.toLowerCase() === cleanUsername)) {
      return { ok: false, error: 'That username is already taken.' };
    }
    if (state.profiles.some((p) => p.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const newUser: StudentProfile = {
      id: `user-${Date.now()}`,
      username: cleanUsername,
      fullName: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      headline: payload.headline.trim() || `${payload.qualification} · ${payload.specialization}`,
      bio: `Engineering & technology student at ${payload.institution}.`,
      qualification: payload.qualification,
      institution: payload.institution.trim(),
      specialization: payload.specialization.trim(),
      academicYear: payload.academicYear,
      graduationYear: payload.graduationYear,
      skills: [],
      interests: [],
      visibility: 'Public',
      joinedAt: new Date().toISOString(),
    };

    // Claim any pending email contributor invitations matching this email
    const claimedContributors = state.contributors.map((c) =>
      c.invitedEmail?.toLowerCase() === newUser.email && !c.userId
        ? { ...c, userId: newUser.id, username: newUser.username, fullName: newUser.fullName }
        : c
    );

    setState((prev) => ({
      ...prev,
      profiles: [newUser, ...prev.profiles],
      contributors: claimedContributors,
      currentUserId: newUser.id,
    }));
    showToast('Student account verified and created');
    return { ok: true };
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    showToast('Signed out');
  };

  const updateProfile = (userId: string, patch: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === userId ? { ...p, ...patch } : p)),
    }));
    showToast('Profile updated');
  };

  const toggleLike = (projectId: string) => {
    if (!currentUser) {
      showToast('Sign in as a student to like projects');
      return;
    }
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) => {
        if (proj.id !== projectId) return proj;
        const alreadyLiked = proj.likesUserIds.includes(currentUser.id);
        return {
          ...proj,
          likesUserIds: alreadyLiked
            ? proj.likesUserIds.filter((id) => id !== currentUser.id)
            : [...proj.likesUserIds, currentUser.id],
        };
      }),
    }));
  };

  const toggleBookmark = (projectId: string) => {
    if (!currentUser) {
      showToast('Sign in as a student to bookmark projects');
      return;
    }
    let added = false;
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) => {
        if (proj.id !== projectId) return proj;
        const alreadySaved = proj.bookmarkedUserIds.includes(currentUser.id);
        added = !alreadySaved;
        return {
          ...proj,
          bookmarkedUserIds: alreadySaved
            ? proj.bookmarkedUserIds.filter((id) => id !== currentUser.id)
            : [...proj.bookmarkedUserIds, currentUser.id],
        };
      }),
    }));
    showToast(added ? 'Saved to your private bookmarks' : 'Removed from bookmarks');
  };

  const toggleFollow = (targetUserId: string) => {
    if (!currentUser) {
      showToast('Sign in to follow creators');
      return;
    }
    if (currentUser.id === targetUserId) return;

    setState((prev) => {
      const exists = prev.follows.some(
        (f) => f.followerId === currentUser.id && f.followingId === targetUserId
      );
      const nextFollows = exists
        ? prev.follows.filter((f) => !(f.followerId === currentUser.id && f.followingId === targetUserId))
        : [...prev.follows, { followerId: currentUser.id, followingId: targetUserId }];

      const nextNotifications = exists
        ? prev.notifications
        : [
            {
              id: `notif-${Date.now()}`,
              recipientId: targetUserId,
              actorId: currentUser.id,
              type: 'new_follower' as const,
              message: `${currentUser.fullName} started following your builds.`,
              linkTo: `/u/${currentUser.username}`,
              isRead: false,
              createdAt: new Date().toISOString(),
            },
            ...prev.notifications,
          ];

      return { ...prev, follows: nextFollows, notifications: nextNotifications };
    });
  };

  const incrementProjectView = (projectId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? { ...p, viewsCount: p.viewsCount + 1 } : p)),
    }));
  };

  const createOrUpdateProject: AppContextValue['createOrUpdateProject'] = (projectData, existingId) => {
    if (!currentUser) {
      return { ok: false, error: 'Authentication required' };
    }

    const baseSlug = (projectData.slug || projectData.title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    if (!baseSlug) {
      return { ok: false, error: 'Project title must contain valid characters.' };
    }

    const slugConflict = state.projects.some((p) => p.slug === baseSlug && p.id !== existingId);
    const finalSlug = slugConflict ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
    const now = new Date().toISOString();

    if (existingId) {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === existingId && p.ownerId === currentUser.id
            ? { ...p, ...projectData, slug: finalSlug, updatedAt: now }
            : p
        ),
      }));
      showToast(projectData.isDraft ? 'Draft saved' : 'Project updated');
      return { ok: true, slug: finalSlug };
    }

    const newProj: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      ownerId: currentUser.id,
      slug: finalSlug,
      viewsCount: 1,
      likesUserIds: [],
      bookmarkedUserIds: [],
      publishedAt: now,
      updatedAt: now,
    };

    setState((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects],
    }));
    showToast(projectData.isDraft ? 'Project saved as draft' : 'Project published to ProjectFolio');
    return { ok: true, slug: finalSlug };
  };

  const deleteProject = (projectId: string) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => !(p.id === projectId && p.ownerId === currentUser.id)),
      contributors: prev.contributors.filter((c) => c.projectId !== projectId),
      reviews: prev.reviews.filter((r) => r.projectId !== projectId),
      comments: prev.comments.filter((c) => c.projectId !== projectId),
    }));
    showToast('Project deleted');
  };

  const inviteContributor: AppContextValue['inviteContributor'] = (
    projectId,
    identifier,
    role,
    contributionDescription
  ) => {
    if (!currentUser) return { ok: false, error: 'Sign in required' };
    const project = state.projects.find((p) => p.id === projectId);
    if (!project || project.ownerId !== currentUser.id) {
      return { ok: false, error: 'Only the project owner can invite contributors.' };
    }

    const clean = identifier.trim().replace(/^@/, '').toLowerCase();
    if (!clean) return { ok: false, error: 'Enter a student username or email address.' };

    const matchedUser = state.profiles.find(
      (p) => p.username.toLowerCase() === clean || p.email.toLowerCase() === clean
    );

    if (matchedUser?.id === currentUser.id) {
      return { ok: false, error: 'You are already the project owner.' };
    }

    const duplicatePending = state.contributors.some(
      (c) =>
        c.projectId === projectId &&
        c.status !== 'declined' &&
        ((matchedUser && c.userId === matchedUser.id) ||
          (!matchedUser && c.invitedEmail?.toLowerCase() === clean))
    );

    if (duplicatePending) {
      return { ok: false, error: 'This contributor has already been invited or accepted.' };
    }

    const invite: ProjectContributor = {
      id: `contrib-${Date.now()}`,
      projectId,
      userId: matchedUser?.id,
      username: matchedUser?.username,
      fullName: matchedUser?.fullName,
      invitedEmail: matchedUser ? matchedUser.email : clean,
      role,
      contributionDescription: contributionDescription.trim(),
      status: 'pending',
      invitedAt: new Date().toISOString(),
    };

    const newNotifications = matchedUser
      ? [
          {
            id: `notif-${Date.now()}`,
            recipientId: matchedUser.id,
            actorId: currentUser.id,
            type: 'contributor_invite' as const,
            message: `${currentUser.fullName} invited you as ${role} on ${project.title}.`,
            linkTo: '/dashboard?tab=contributions',
            isRead: false,
            createdAt: new Date().toISOString(),
          },
          ...state.notifications,
        ]
      : state.notifications;

    setState((prev) => ({
      ...prev,
      contributors: [invite, ...prev.contributors],
      notifications: newNotifications,
    }));

    showToast(
      matchedUser
        ? `Invitation sent to @${matchedUser.username}`
        : `Pending invitation recorded for ${clean}`
    );
    return { ok: true };
  };

  const respondToInvitation = (contributorId: string, decision: 'accepted' | 'declined') => {
    if (!currentUser) return;
    const target = state.contributors.find((c) => c.id === contributorId);
    if (!target || target.userId !== currentUser.id) return;

    const project = state.projects.find((p) => p.id === target.projectId);

    setState((prev) => ({
      ...prev,
      contributors: prev.contributors.map((c) =>
        c.id === contributorId
          ? {
              ...c,
              status: decision,
              acceptedAt: decision === 'accepted' ? new Date().toISOString() : undefined,
            }
          : c
      ),
      notifications: project
        ? [
            {
              id: `notif-${Date.now()}`,
              recipientId: project.ownerId,
              actorId: currentUser.id,
              type: decision === 'accepted' ? 'contributor_accepted' : 'contributor_declined',
              message: `${currentUser.fullName} ${decision} your contributor invitation on ${project.title}.`,
              linkTo: `/projects/${project.slug}`,
              isRead: false,
              createdAt: new Date().toISOString(),
            },
            ...prev.notifications,
          ]
        : prev.notifications,
    }));

    showToast(
      decision === 'accepted'
        ? 'Contribution accepted and now publicly attributed'
        : 'Contribution invitation declined'
    );
  };

  const removeContribution = (contributorId: string) => {
    if (!currentUser) return;
    const target = state.contributors.find((c) => c.id === contributorId);
    const project = target ? state.projects.find((p) => p.id === target.projectId) : undefined;
    if (!target) return;
    if (target.userId !== currentUser.id && project?.ownerId !== currentUser.id) return;

    setState((prev) => ({
      ...prev,
      contributors: prev.contributors.filter((c) => c.id !== contributorId),
    }));
    showToast('Contributor attribution removed');
  };

  const submitReview: AppContextValue['submitReview'] = (projectId, reviewType, criteria, feedback) => {
    if (!currentUser) return { ok: false, error: 'Sign in as a verified student to submit reviews.' };
    const project = state.projects.find((p) => p.id === projectId);
    if (!project) return { ok: false, error: 'Project not found.' };
    if (project.ownerId === currentUser.id) {
      return { ok: false, error: 'Project owners cannot review their own projects.' };
    }
    const existing = state.reviews.find(
      (r) => r.projectId === projectId && r.reviewerId === currentUser.id && r.reviewType === reviewType
    );
    if (existing) {
      return { ok: false, error: `You have already submitted a ${reviewType} review for this project.` };
    }

    const values = Object.values(criteria);
    const avg = values.length ? Number((values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)) : 5;

    const newReview: ProjectReview = {
      id: `rev-${Date.now()}`,
      projectId,
      reviewerId: currentUser.id,
      reviewType,
      overallRating: avg,
      criteria,
      feedback: feedback.trim(),
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      reviews: [newReview, ...prev.reviews],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          recipientId: project.ownerId,
          actorId: currentUser.id,
          type: 'new_review',
          message: `${currentUser.fullName} published a ${reviewType} review (${avg}/5) on ${project.title}.`,
          linkTo: `/projects/${project.slug}`,
          isRead: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.notifications,
      ],
    }));
    showToast(`${reviewType === 'technical' ? 'Technical' : 'Community'} review published`);
    return { ok: true };
  };

  const deleteReview = (reviewId: string) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => !(r.id === reviewId && r.reviewerId === currentUser.id)),
    }));
    showToast('Review deleted');
  };

  const addComment = (projectId: string, content: string, parentId?: string) => {
    if (!currentUser || !content.trim()) return;
    const project = state.projects.find((p) => p.id === projectId);
    if (!project) return;

    const newComment: ProjectComment = {
      id: `cmt-${Date.now()}`,
      projectId,
      userId: currentUser.id,
      parentId,
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextNotifications =
      project.ownerId !== currentUser.id
        ? [
            {
              id: `notif-${Date.now()}`,
              recipientId: project.ownerId,
              actorId: currentUser.id,
              type: 'new_comment' as const,
              message: `${currentUser.fullName} ${parentId ? 'replied' : 'commented'} on ${project.title}.`,
              linkTo: `/projects/${project.slug}`,
              isRead: false,
              createdAt: new Date().toISOString(),
            },
            ...state.notifications,
          ]
        : state.notifications;

    setState((prev) => ({
      ...prev,
      comments: [...prev.comments, newComment],
      notifications: nextNotifications,
    }));
    showToast('Comment posted');
  };

  const deleteComment = (commentId: string) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      comments: prev.comments.filter(
        (c) => !(c.id === commentId && c.userId === currentUser.id) && c.parentId !== commentId
      ),
    }));
  };

  const markNotificationRead = (notifId: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === notifId ? { ...n, isRead: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.recipientId === currentUser.id ? { ...n, isRead: true } : n
      ),
    }));
    showToast('All notifications marked as read');
  };

  return (
    <AppContext.Provider
      value={{
        theme: state.theme,
        toggleTheme,
        categories: CATEGORIES,
        profiles: state.profiles,
        projects: state.projects,
        contributors: state.contributors,
        reviews: state.reviews,
        comments: state.comments,
        notifications: state.notifications,
        follows: state.follows,
        currentUser,
        toastMessage,
        showToast,
        loginAsDemoUser,
        loginByEmail,
        registerStudent,
        logout,
        updateProfile,
        toggleLike,
        toggleBookmark,
        toggleFollow,
        incrementProjectView,
        createOrUpdateProject,
        deleteProject,
        inviteContributor,
        respondToInvitation,
        removeContribution,
        submitReview,
        deleteReview,
        addComment,
        deleteComment,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
