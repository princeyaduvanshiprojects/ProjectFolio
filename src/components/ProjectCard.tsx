import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Heart } from 'lucide-react';
import { Project } from '../types/projectfolio';
import { useApp } from '../context/AppContext';
import { Avatar } from './Avatar';

interface ProjectCardProps {
  project: Project;
}

function ProjectVisualFallback({
  title,
  variant = 'neural',
}: {
  title: string;
  variant?: 'neural' | 'network' | 'compiler' | 'robotics';
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100 dark:bg-[#0F172A] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full opacity-80 text-[#6366F1] dark:text-[#38BDF8]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#grid-${variant})`} />
        {variant === 'compiler' ? (
          <g stroke="currentColor" strokeWidth="1.5">
            <rect x="34" y="42" width="68" height="36" rx="4" strokeOpacity="0.6" />
            <rect x="128" y="72" width="68" height="36" rx="4" strokeOpacity="0.85" />
            <rect x="222" y="42" width="64" height="36" rx="4" strokeOpacity="0.6" />
            <path d="M102 60 H116 V90 H128" strokeOpacity="0.7" />
            <path d="M196 90 H210 V60 H222" strokeOpacity="0.7" />
            <circle cx="162" cy="134" r="14" strokeOpacity="0.45" />
            <path d="M162 108 V120" strokeOpacity="0.45" />
          </g>
        ) : (
          <g stroke="currentColor" strokeWidth="1.5">
            <circle cx="72" cy="90" r="22" strokeOpacity="0.55" />
            <circle cx="160" cy="52" r="18" strokeOpacity="0.8" />
            <circle cx="160" cy="128" r="18" strokeOpacity="0.8" />
            <circle cx="248" cy="90" r="24" strokeOpacity="0.6" />
            <path d="M92 80 L142 56 M92 100 L142 124 M178 56 L226 80 M178 124 L226 100" strokeOpacity="0.5" />
          </g>
        )}
      </svg>
      <span className="sr-only">{title}</span>
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { categories, profiles, currentUser, toggleLike, toggleBookmark } = useApp();
  const [imgError, setImgError] = useState(false);

  const owner = profiles.find((p) => p.id === project.ownerId);
  const category = categories.find((c) => c.slug === project.categorySlug);
  const isLiked = currentUser ? project.likesUserIds.includes(currentUser.id) : false;
  const isBookmarked = currentUser ? project.bookmarkedUserIds.includes(currentUser.id) : false;

  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] overflow-hidden transition-colors duration-200 hover:border-slate-300 dark:hover:border-slate-600">
      <Link
        to={`/projects/${project.slug}`}
        className="block aspect-[16/10] w-full overflow-hidden border-b border-slate-200 dark:border-[#263244] bg-slate-100 dark:bg-[#111827]"
      >
        {project.coverImageUrl && !imgError ? (
          <img
            src={project.coverImageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <ProjectVisualFallback title={project.title} variant={project.schematicVariant} />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8] mb-2 truncate">
          <span className="font-medium text-[#6366F1] dark:text-[#38BDF8] truncate">
            {category?.name ?? 'Engineering'}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{project.status}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{project.projectType.replace(' Project', '')}</span>
        </div>

        <Link to={`/projects/${project.slug}`} className="block">
          <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-[#F8FAFC] group-hover:text-[#6366F1] dark:group-hover:text-[#38BDF8] transition-colors line-clamp-2">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] line-clamp-2 flex-1">
          {project.tagline}
        </p>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#263244]/80 text-xs text-slate-500 dark:text-[#94A3B8] truncate">
          {project.technologies.slice(0, 4).join(' · ')}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          {owner ? (
            <Link
              to={`/u/${owner.username}`}
              className="flex items-center gap-2.5 min-w-0 hover:opacity-85 transition-opacity"
            >
              <Avatar src={owner.avatarUrl} name={owner.fullName} size="sm" />
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-900 dark:text-[#F8FAFC] truncate">
                  {owner.fullName}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-[#94A3B8] truncate">
                  {owner.qualification} · {owner.institution}
                </div>
              </div>
            </Link>
          ) : (
            <span className="text-xs text-slate-500">Student Builder</span>
          )}

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => toggleLike(project.id)}
              aria-label={isLiked ? 'Unlike project' : 'Like project'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                isLiked
                  ? 'text-rose-500 bg-rose-500/10'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#111827]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} />
              <span>{project.likesUserIds.length}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(project.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark project'}
              className={`inline-flex items-center justify-center rounded-lg p-1.5 transition-colors shrink-0 ${
                isBookmarked
                  ? 'text-[#6366F1] dark:text-[#38BDF8] bg-[#6366F1]/10'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#111827]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
