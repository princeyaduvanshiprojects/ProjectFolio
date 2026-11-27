import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, MapPin, UserCheck, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';
import { ProjectCard } from '../components/ProjectCard';

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { profiles, projects, contributors, follows, currentUser, toggleFollow } = useApp();
  const [tab, setTab] = useState<'projects' | 'contributions' | 'about'>('projects');

  const profile = profiles.find((p) => p.username.toLowerCase() === username?.toLowerCase());

  if (!profile) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Student Profile Not Found
        </h1>
        <Link
          to="/explore"
          className="mt-6 inline-flex rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Explore Projects
        </Link>
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === profile.id;
  if (profile.visibility === 'Private' && !isOwnProfile) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Private Student Profile
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
          @{profile.username} has set their profile visibility to private.
        </p>
      </div>
    );
  }

  const ownedProjects = projects.filter(
    (p) => p.ownerId === profile.id && !p.isDraft && (p.visibility === 'Public' || isOwnProfile)
  );
  const acceptedContribs = contributors.filter(
    (c) => c.userId === profile.id && c.status === 'accepted'
  );
  const followersCount = follows.filter((f) => f.followingId === profile.id).length;
  const followingCount = follows.filter((f) => f.followerId === profile.id).length;
  const isFollowing = currentUser
    ? follows.some((f) => f.followerId === currentUser.id && f.followingId === profile.id)
    : false;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Profile Header */}
      <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <Avatar src={profile.avatarUrl} name={profile.fullName} size="xl" />
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                {profile.fullName}
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-[#94A3B8]">
                @{profile.username} · {profile.qualification} in {profile.specialization}
              </p>
              <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                {profile.headline}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-[#94A3B8]">
                <span>{profile.institution}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {profile.academicYear} (Class of {profile.graduationYear})
                </span>
                {profile.location && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {profile.location}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {isOwnProfile ? (
              <Link
                to="/dashboard?tab=settings"
                className="rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-4 py-2 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]"
              >
                Edit Profile
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => toggleFollow(profile.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  isFollowing
                    ? 'border border-slate-300 dark:border-[#263244] bg-slate-100 dark:bg-[#0B1020] text-slate-900 dark:text-[#F8FAFC]'
                    : 'bg-[#6366F1] text-white hover:bg-[#5558E6]'
                }`}
              >
                {isFollowing ? <UserCheck className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-[#263244] grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm tabular-nums">
          <div>
            <div className="font-mono text-xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
              {ownedProjects.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Projects</div>
          </div>
          <div>
            <div className="font-mono text-xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
              {acceptedContribs.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Accepted Contributions</div>
          </div>
          <div>
            <div className="font-mono text-xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
              {followersCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Followers</div>
          </div>
          <div>
            <div className="font-mono text-xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
              {followingCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Following</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex items-center gap-2 border-b border-slate-200 dark:border-[#263244]">
        <button
          type="button"
          onClick={() => setTab('projects')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
            tab === 'projects'
              ? 'border-[#6366F1] text-[#6366F1] dark:text-[#38BDF8]'
              : 'border-transparent text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Projects ({ownedProjects.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('contributions')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
            tab === 'contributions'
              ? 'border-[#6366F1] text-[#6366F1] dark:text-[#38BDF8]'
              : 'border-transparent text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Contributions ({acceptedContribs.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('about')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
            tab === 'about'
              ? 'border-[#6366F1] text-[#6366F1] dark:text-[#38BDF8]'
              : 'border-transparent text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Skills & Bio
        </button>
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {tab === 'projects' && (
          <>
            {ownedProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
                No public projects published yet.
              </p>
            )}
          </>
        )}

        {tab === 'contributions' && (
          <div className="space-y-4">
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
                        className="mt-1 block font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] hover:underline"
                      >
                        {proj.title}
                      </Link>
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
                        {c.contributionDescription}
                      </p>
                    </div>
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="text-xs font-semibold text-[#6366F1] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0"
                    >
                      View Project →
                    </Link>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
                No accepted project contributions yet.
              </p>
            )}
          </div>
        )}

        {tab === 'about' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6 space-y-4">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Biography
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {profile.bio}
              </p>
              <div className="pt-4 border-t border-slate-200 dark:border-[#263244] space-y-2 text-xs">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>GitHub Profile</span>
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>LinkedIn Profile</span>
                  </a>
                )}
                {profile.websiteUrl && (
                  <a
                    href={profile.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-[#6366F1] dark:text-[#38BDF8] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Personal Website</span>
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6 space-y-4">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Technical Skills & Interests
              </h2>
              <div>
                <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Skills</div>
                <div className="mt-1.5 text-sm text-slate-900 dark:text-[#F8FAFC]">
                  {profile.skills.length ? profile.skills.join(' · ') : 'Not listed yet'}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-[#263244]">
                <div className="text-xs text-slate-500 dark:text-[#94A3B8]">Research & Build Interests</div>
                <div className="mt-1.5 text-sm text-slate-900 dark:text-[#F8FAFC]">
                  {profile.interests.length ? profile.interests.join(' · ') : 'Not listed yet'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
