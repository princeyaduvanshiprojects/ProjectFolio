import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  ExternalLink,
  Eye,
  Heart,
  MessageSquare,
  Share2,
  Star,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';
import { ProjectCard } from '../components/ProjectCard';
import { ContributorRole, ReviewRatings } from '../types/projectfolio';

const TECHNICAL_CRITERIA = [
  'Code Quality',
  'Architecture',
  'Implementation',
  'Performance',
  'Security',
  'Maintainability',
  'Documentation',
];

const COMMUNITY_CRITERIA = [
  'Innovation',
  'Usefulness',
  'Problem Solving',
  'User Experience',
  'Presentation',
];

const CONTRIBUTOR_ROLES: ContributorRole[] = [
  'Project Lead',
  'Frontend Developer',
  'Backend Developer',
  'Full-Stack Developer',
  'UI/UX Designer',
  'Researcher',
  'Data Scientist',
  'Machine Learning Engineer',
  'AI Engineer',
  'Hardware Engineer',
  'IoT Developer',
  'Cybersecurity Researcher',
  'Documentation',
  'Testing and QA',
];

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const {
    projects,
    profiles,
    categories,
    contributors,
    reviews,
    comments,
    currentUser,
    toggleLike,
    toggleBookmark,
    incrementProjectView,
    inviteContributor,
    submitReview,
    deleteReview,
    addComment,
    deleteComment,
    showToast,
  } = useApp();

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      incrementProjectView(project.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  // Contributor invitation form state (owner only)
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteIdentifier, setInviteIdentifier] = useState('');
  const [inviteRole, setInviteRole] = useState<ContributorRole>('Frontend Developer');
  const [inviteDesc, setInviteDesc] = useState('');
  const [inviteError, setInviteError] = useState<string | null>(null);

  // Review state
  const [activeReviewTab, setActiveReviewTab] = useState<'technical' | 'community'>('technical');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState('');
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [techRatings, setTechRatings] = useState<ReviewRatings>(() =>
    Object.fromEntries(TECHNICAL_CRITERIA.map((c) => [c, 5]))
  );
  const [commRatings, setCommRatings] = useState<ReviewRatings>(() =>
    Object.fromEntries(COMMUNITY_CRITERIA.map((c) => [c, 5]))
  );

  // Comments state
  const [commentText, setCommentText] = useState('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Project Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
          The project link may have changed or is restricted to authorized viewers.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const isOwner = currentUser?.id === project.ownerId;
  if ((project.isDraft || project.visibility === 'Private') && !isOwner) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Private Project
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
          This project is currently private or in draft mode and is visible only to its creator.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Explore Public Projects
        </Link>
      </div>
    );
  }

  const owner = profiles.find((p) => p.id === project.ownerId);
  const category = categories.find((c) => c.slug === project.categorySlug);
  const isLiked = currentUser ? project.likesUserIds.includes(currentUser.id) : false;
  const isBookmarked = currentUser ? project.bookmarkedUserIds.includes(currentUser.id) : false;

  // Strictly only show accepted contributors publicly (PRD Module 4 rule)
  const acceptedContributors = contributors.filter(
    (c) => c.projectId === project.id && c.status === 'accepted'
  );
  const pendingContributors = isOwner
    ? contributors.filter((c) => c.projectId === project.id && c.status === 'pending')
    : [];

  const technicalReviews = reviews.filter(
    (r) => r.projectId === project.id && r.reviewType === 'technical'
  );
  const communityReviews = reviews.filter(
    (r) => r.projectId === project.id && r.reviewType === 'community'
  );

  const avgRating = (list: typeof reviews) =>
    list.length
      ? (list.reduce((sum, r) => sum + r.overallRating, 0) / list.length).toFixed(1)
      : null;

  const displayedReviews = activeReviewTab === 'technical' ? technicalReviews : communityReviews;
  const alreadyReviewedActiveType = currentUser
    ? displayedReviews.some((r) => r.reviewerId === currentUser.id)
    : false;

  const projectComments = comments.filter((c) => c.projectId === project.id);
  const topLevelComments = projectComments.filter((c) => !c.parentId);

  const relatedProjects = projects
    .filter(
      (p) =>
        p.id !== project.id &&
        !p.isDraft &&
        p.visibility === 'Public' &&
        p.categorySlug === project.categorySlug
    )
    .slice(0, 3);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url).catch(() => {});
    showToast('Project link copied to clipboard');
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteError(null);
    const res = inviteContributor(project.id, inviteIdentifier, inviteRole, inviteDesc);
    if (!res.ok) {
      setInviteError(res.error ?? 'Could not send invitation');
      return;
    }
    setInviteIdentifier('');
    setInviteDesc('');
    setShowInviteForm(false);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError(null);
    const criteria = activeReviewTab === 'technical' ? techRatings : commRatings;
    const res = submitReview(project.id, activeReviewTab, criteria, reviewFeedback);
    if (!res.ok) {
      setReviewError(res.error ?? 'Could not submit review');
      return;
    }
    setReviewFeedback('');
    setShowReviewForm(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(project.id, commentText);
    setCommentText('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Explore</span>
        </Link>

        {isOwner && (
          <Link
            to={`/dashboard?tab=edit&projectId=${project.id}`}
            className="rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] px-3.5 py-1.5 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] hover:border-[#6366F1] transition-colors"
          >
            Edit Project
          </Link>
        )}
      </div>

      {/* Header Block */}
      <div className="border-b border-slate-200 dark:border-[#263244] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
          <Link
            to={`/categories/${project.categorySlug}`}
            className="font-medium text-[#6366F1] dark:text-[#38BDF8] hover:underline"
          >
            {category?.name ?? 'Engineering'}
          </Link>
          <span aria-hidden="true">·</span>
          <span>{project.projectType}</span>
          <span aria-hidden="true">·</span>
          <span>{project.status}</span>
          {project.academicContext && (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.academicContext}</span>
            </>
          )}
        </div>

        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] [text-wrap:balance]">
          {project.title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-[#94A3B8] max-w-3xl">
          {project.tagline}
        </p>

        {/* Creator + Action Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {owner && (
            <Link to={`/u/${owner.username}`} className="flex items-center gap-3 hover:opacity-85">
              <Avatar src={owner.avatarUrl} name={owner.fullName} size="md" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  {owner.fullName}
                </div>
                <div className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  @{owner.username} · {owner.qualification} · {owner.institution}
                </div>
              </div>
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-slate-500 dark:text-[#94A3B8] tabular-nums">
              <Eye className="h-3.5 w-3.5" />
              <span>{project.viewsCount} views</span>
            </span>

            <button
              type="button"
              onClick={() => toggleLike(project.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold tabular-nums transition-colors ${
                isLiked
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-500'
                  : 'border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] text-slate-700 dark:text-[#F8FAFC]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} />
              <span>{project.likesUserIds.length}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(project.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#6366F1] dark:text-[#38BDF8]'
                  : 'border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] text-slate-700 dark:text-[#F8FAFC]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-[#F8FAFC] hover:border-slate-400"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      {project.coverImageUrl && (
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 dark:border-[#263244] bg-slate-900 max-h-[480px]">
          <img
            src={project.coverImageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[480px] object-cover"
          />
        </div>
      )}

      {/* Main Content + Technical Sidebar */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
              Project Overview
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
              {project.description}
            </p>
          </section>

          <section className="pt-6 border-t border-slate-200 dark:border-[#263244] grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Problem Statement
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {project.problemStatement}
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Proposed Solution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {project.proposedSolution}
              </p>
            </div>
          </section>

          <section className="pt-6 border-t border-slate-200 dark:border-[#263244]">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
              How It Works & Architecture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {project.howItWorks}
            </p>
            {project.targetAudience && (
              <p className="mt-4 text-xs text-slate-500 dark:text-[#94A3B8]">
                <strong className="text-slate-800 dark:text-[#F8FAFC]">Target Audience:</strong>{' '}
                {project.targetAudience}
              </p>
            )}
          </section>

          {project.participationAchievements && (
            <section className="pt-6 border-t border-slate-200 dark:border-[#263244]">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Participation & Achievements
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {project.participationAchievements}
              </p>
            </section>
          )}

          {/* Dual Reviews Section */}
          <section className="pt-8 border-t border-slate-200 dark:border-[#263244]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                  Project Reviews
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-[#94A3B8]">
                  Technical evaluations and community impressions are scored separately.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#151F32]">
                <button
                  type="button"
                  onClick={() => setActiveReviewTab('technical')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeReviewTab === 'technical'
                      ? 'bg-white dark:bg-[#0B1020] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-[#94A3B8]'
                  }`}
                >
                  Technical ({technicalReviews.length})
                  {avgRating(technicalReviews) ? ` · ${avgRating(technicalReviews)}` : ''}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReviewTab('community')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeReviewTab === 'community'
                      ? 'bg-white dark:bg-[#0B1020] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-[#94A3B8]'
                  }`}
                >
                  Community ({communityReviews.length})
                  {avgRating(communityReviews) ? ` · ${avgRating(communityReviews)}` : ''}
                </button>
              </div>
            </div>

            {currentUser && !isOwner && !alreadyReviewedActiveType && (
              <div className="mt-5">
                {!showReviewForm ? (
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(true)}
                    className="rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] px-4 py-2 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] hover:border-[#6366F1] transition-colors"
                  >
                    Write a {activeReviewTab === 'technical' ? 'Technical' : 'Community'} Review
                  </button>
                ) : (
                  <form
                    onSubmit={handleReviewSubmit}
                    className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        Submit {activeReviewTab === 'technical' ? 'Technical' : 'Community'} Review
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(activeReviewTab === 'technical' ? TECHNICAL_CRITERIA : COMMUNITY_CRITERIA).map(
                        (criterion) => {
                          const stateObj = activeReviewTab === 'technical' ? techRatings : commRatings;
                          const setFn = activeReviewTab === 'technical' ? setTechRatings : setCommRatings;
                          return (
                            <div
                              key={criterion}
                              className="flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-300"
                            >
                              <span>{criterion}</span>
                              <select
                                aria-label={criterion}
                                value={stateObj[criterion]}
                                onChange={(e) =>
                                  setFn((prev) => ({ ...prev, [criterion]: Number(e.target.value) }))
                                }
                                className="rounded border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-2 py-1 text-xs font-mono"
                              >
                                {[5, 4, 3, 2, 1].map((n) => (
                                  <option key={n} value={n}>
                                    {n} / 5
                                  </option>
                                ))}
                              </select>
                            </div>
                          );
                        }
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 dark:text-[#94A3B8] mb-1.5">
                        Constructive Feedback
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={reviewFeedback}
                        onChange={(e) => setReviewFeedback(e.target.value)}
                        placeholder="Share specific observations about implementation, trade-offs, or user experience..."
                        className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
                      />
                    </div>

                    {reviewError && <p className="text-xs text-rose-500">{reviewError}</p>}

                    <button
                      type="submit"
                      className="rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5558E6]"
                    >
                      Publish Review
                    </button>
                  </form>
                )}
              </div>
            )}

            <div className="mt-6 space-y-4">
              {displayedReviews.length > 0 ? (
                displayedReviews.map((rev) => {
                  const reviewer = profiles.find((p) => p.id === rev.reviewerId);
                  return (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {reviewer && (
                            <Avatar src={reviewer.avatarUrl} name={reviewer.fullName} size="sm" />
                          )}
                          <div>
                            <Link
                              to={reviewer ? `/u/${reviewer.username}` : '#'}
                              className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] hover:underline"
                            >
                              {reviewer?.fullName ?? 'Student Reviewer'}
                            </Link>
                            <div className="text-xs text-slate-500 dark:text-[#94A3B8]">
                              {reviewer?.qualification} · {new Date(rev.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1 font-mono text-sm font-semibold text-amber-500 tabular-nums">
                            <Star className="h-4 w-4 fill-current" />
                            <span>{rev.overallRating.toFixed(1)}</span>
                          </span>
                          {currentUser?.id === rev.reviewerId && (
                            <button
                              type="button"
                              onClick={() => deleteReview(rev.id)}
                              className="text-xs text-rose-500 hover:underline"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {rev.feedback}
                      </p>

                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-[#263244] flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-[#94A3B8] font-mono">
                        {Object.entries(rev.criteria).map(([k, v]) => (
                          <span key={k}>
                            {k}: {v}/5
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
                  No {activeReviewTab} reviews submitted yet.
                </p>
              )}
            </div>
          </section>

          {/* Comments Section */}
          <section className="pt-8 border-t border-slate-200 dark:border-[#263244]">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC] flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              <span>Discussion ({projectComments.length})</span>
            </h2>

            {currentUser ? (
              <form onSubmit={handleCommentSubmit} className="mt-4 flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Ask about implementation details or leave technical feedback..."
                  className="flex-1 rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] px-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC]"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5558E6] whitespace-nowrap shrink-0"
                >
                  Post Comment
                </button>
              </form>
            ) : (
              <p className="mt-3 text-xs text-slate-500 dark:text-[#94A3B8]">
                <Link to="/login" className="text-[#6366F1] dark:text-[#38BDF8] hover:underline">
                  Sign in
                </Link>{' '}
                to comment or review this project.
              </p>
            )}

            <div className="mt-6 space-y-5">
              {topLevelComments.map((cmt) => {
                const author = profiles.find((p) => p.id === cmt.userId);
                const replies = projectComments.filter((r) => r.parentId === cmt.id);
                return (
                  <div key={cmt.id} className="space-y-3">
                    <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          {author && <Avatar src={author.avatarUrl} name={author.fullName} size="sm" />}
                          <div>
                            <Link
                              to={author ? `/u/${author.username}` : '#'}
                              className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] hover:underline"
                            >
                              {author?.fullName ?? 'Student'}
                            </Link>
                            <span className="ml-2 text-[11px] text-slate-500 dark:text-[#94A3B8]">
                              {new Date(cmt.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          {currentUser && (
                            <button
                              type="button"
                              onClick={() =>
                                setReplyingToId((prev) => (prev === cmt.id ? null : cmt.id))
                              }
                              className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
                            >
                              Reply
                            </button>
                          )}
                          {currentUser?.id === cmt.userId && (
                            <button
                              type="button"
                              onClick={() => deleteComment(cmt.id)}
                              className="text-rose-500 hover:underline"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300">{cmt.content}</p>
                    </div>

                    {replyingToId === cmt.id && currentUser && (
                      <div className="ml-6 flex gap-2">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write a reply..."
                          className="flex-1 rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!replyText.trim()) return;
                            addComment(project.id, replyText, cmt.id);
                            setReplyText('');
                            setReplyingToId(null);
                          }}
                          className="rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white"
                        >
                          Reply
                        </button>
                      </div>
                    )}

                    {replies.map((rep) => {
                      const repAuthor = profiles.find((p) => p.id === rep.userId);
                      return (
                        <div
                          key={rep.id}
                          className="ml-6 rounded-xl border border-slate-200 dark:border-[#263244] bg-slate-50 dark:bg-[#111827] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {repAuthor && (
                                <Avatar src={repAuthor.avatarUrl} name={repAuthor.fullName} size="sm" />
                              )}
                              <span className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                                {repAuthor?.fullName ?? 'Student'}
                              </span>
                              <span className="text-[11px] text-slate-500">
                                {new Date(rep.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                            {currentUser?.id === rep.userId && (
                              <button
                                type="button"
                                onClick={() => deleteComment(rep.id)}
                                className="text-xs text-rose-500 hover:underline"
                              >
                                Delete
                              </button>
                            )}
                          </div>
                          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{rep.content}</p>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Tech Stack, Links, Contributors */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
              Technology Stack
            </h3>
            <div className="mt-3 space-y-3 text-xs">
              <div>
                <div className="text-slate-500 dark:text-[#94A3B8]">Languages</div>
                <div className="mt-1 font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {project.languages.length ? project.languages.join(' · ') : 'Not specified'}
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-[#263244]">
                <div className="text-slate-500 dark:text-[#94A3B8]">Frameworks, Tools & Hardware</div>
                <div className="mt-1 font-medium text-slate-900 dark:text-[#F8FAFC]">
                  {project.technologies.join(' · ')}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
              Project Resources
            </h3>
            <div className="mt-3 space-y-2.5 text-xs">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.documentationUrl && (
                <a
                  href={project.documentationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                >
                  <span>Documentation</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.researchPaperUrl && (
                <a
                  href={project.researchPaperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                >
                  <span>Research Paper</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {!project.githubUrl &&
                !project.demoUrl &&
                !project.documentationUrl &&
                !project.researchPaperUrl && (
                  <p className="text-slate-500 dark:text-[#94A3B8]">
                    No external repository links attached. Documented directly on ProjectFolio.
                  </p>
                )}
            </div>
          </div>

          {/* Contributor Recognition Card */}
          <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Verified Contributors
              </h3>
              {isOwner && (
                <button
                  type="button"
                  onClick={() => setShowInviteForm((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Invite</span>
                </button>
              )}
            </div>

            {showInviteForm && isOwner && (
              <form
                onSubmit={handleInviteSubmit}
                className="mt-4 pt-4 border-t border-slate-200 dark:border-[#263244] space-y-3"
              >
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] mb-1">
                    Student Username or Email
                  </label>
                  <input
                    required
                    type="text"
                    value={inviteIdentifier}
                    onChange={(e) => setInviteIdentifier(e.target.value)}
                    placeholder="e.g. mayalin or student@edu"
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] mb-1">
                    Contributor Role
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as ContributorRole)}
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                  >
                    {CONTRIBUTOR_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] mb-1">
                    Contribution Description
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={inviteDesc}
                    onChange={(e) => setInviteDesc(e.target.value)}
                    placeholder="What did they build or contribute?"
                    className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
                  />
                </div>
                {inviteError && <p className="text-xs text-rose-500">{inviteError}</p>}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#6366F1] px-3 py-2 text-xs font-semibold text-white hover:bg-[#5558E6]"
                >
                  Send Contributor Invite
                </button>
              </form>
            )}

            <div className="mt-4 space-y-4">
              {acceptedContributors.length > 0 ? (
                acceptedContributors.map((c) => {
                  const profile = profiles.find((p) => p.id === c.userId);
                  return (
                    <div
                      key={c.id}
                      className="pt-3 first:pt-0 border-t first:border-t-0 border-slate-100 dark:border-[#263244]"
                    >
                      <div className="flex items-center gap-2.5">
                        <Avatar
                          src={profile?.avatarUrl}
                          name={profile?.fullName ?? c.fullName ?? 'Contributor'}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <Link
                            to={profile ? `/u/${profile.username}` : '#'}
                            className="block text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] hover:underline truncate"
                          >
                            {profile?.fullName ?? c.fullName}
                          </Link>
                          <div className="text-[11px] text-[#6366F1] dark:text-[#38BDF8]">
                            {c.role}
                          </div>
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-slate-600 dark:text-[#94A3B8]">
                        {c.contributionDescription}
                      </p>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  Solo build by {owner?.fullName ?? 'creator'}.
                </p>
              )}

              {isOwner && pendingContributors.length > 0 && (
                <div className="pt-3 border-t border-slate-200 dark:border-[#263244]">
                  <div className="text-[11px] font-medium text-amber-500">
                    Pending Invitations (Private until accepted)
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-500 dark:text-[#94A3B8]">
                    {pendingContributors.map((p) => (
                      <li key={p.id}>
                        {p.fullName ?? p.invitedEmail} · {p.role}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="mt-16 pt-10 border-t border-slate-200 dark:border-[#263244]">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC] mb-6">
            Related Projects in {category?.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.id} project={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
