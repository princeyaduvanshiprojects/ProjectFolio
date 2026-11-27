import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectStatus, ProjectType } from '../types/projectfolio';

const PROJECT_TYPES: ProjectType[] = [
  'Academic Project',
  'Mini Project',
  'Major Project',
  'Hackathon Project',
  'Research Project',
  'Open Source Project',
  'Personal Project',
  'Startup Prototype',
  'Team Project',
];

const PROJECT_STATUSES: ProjectStatus[] = [
  'Idea',
  'In Development',
  'Prototype',
  'Completed',
  'Looking for Contributors',
  'Open Source',
];

type SortOption = 'latest' | 'most-viewed' | 'most-liked' | 'most-bookmarked';

export function ExplorePage() {
  const { projects, categories, profiles } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [showFilters, setShowFilters] = useState(false);

  const publicProjects = useMemo(
    () => projects.filter((p) => !p.isDraft && p.visibility === 'Public'),
    [projects]
  );

  const allTechs = useMemo(() => {
    const set = new Set<string>();
    publicProjects.forEach((p) => {
      p.technologies.forEach((t) => set.add(t));
      p.languages.forEach((l) => set.add(l));
    });
    return Array.from(set).sort();
  }, [publicProjects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return publicProjects
      .filter((p) => {
        if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
        if (selectedType !== 'all' && p.projectType !== selectedType) return false;
        if (selectedStatus !== 'all' && p.status !== selectedStatus) return false;
        if (
          selectedTech !== 'all' &&
          !p.technologies.includes(selectedTech) &&
          !p.languages.includes(selectedTech)
        ) {
          return false;
        }
        if (q) {
          const owner = profiles.find((u) => u.id === p.ownerId);
          const cat = categories.find((c) => c.slug === p.categorySlug);
          const haystack = [
            p.title,
            p.tagline,
            p.description,
            p.projectType,
            cat?.name ?? '',
            owner?.username ?? '',
            owner?.fullName ?? '',
            ...p.technologies,
            ...p.languages,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'most-viewed') return b.viewsCount - a.viewsCount;
        if (sortBy === 'most-liked') return b.likesUserIds.length - a.likesUserIds.length;
        if (sortBy === 'most-bookmarked') return b.bookmarkedUserIds.length - a.bookmarkedUserIds.length;
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      });
  }, [
    publicProjects,
    query,
    selectedCategory,
    selectedType,
    selectedStatus,
    selectedTech,
    sortBy,
    profiles,
    categories,
  ]);

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedType !== 'all' ||
    selectedStatus !== 'all' ||
    selectedTech !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedType('all');
    setSelectedStatus('all');
    setSelectedTech('all');
    setSortBy('latest');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 dark:border-[#263244]">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Explore Student Projects
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
            Search across engineering disciplines, technologies, project types, and academic prototypes.
          </p>
        </div>

        <div className="text-xs font-mono text-slate-500 dark:text-[#94A3B8] tabular-nums">
          Showing {filtered.length} of {publicProjects.length} projects
        </div>
      </div>

      {/* Search + Controls */}
      <div className="mt-6 flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by project title, technology, category, or creator..."
            className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:border-[#6366F1]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              showFilters
                ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#6366F1] dark:text-[#38BDF8]'
                : 'border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] text-slate-700 dark:text-[#F8FAFC]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
          </button>

          <select
            aria-label="Sort projects"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] px-3.5 py-2.5 text-xs font-medium text-slate-900 dark:text-[#F8FAFC] focus:outline-none focus:border-[#6366F1]"
          >
            <option value="latest">Sort: Latest</option>
            <option value="most-viewed">Sort: Most Viewed</option>
            <option value="most-liked">Sort: Most Liked</option>
            <option value="most-bookmarked">Sort: Most Bookmarked</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <X className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Category segmented filter strip */}
      <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-[#6366F1] text-white'
              : 'bg-slate-200/70 dark:bg-[#151F32] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === cat.slug
                ? 'bg-[#6366F1] text-white'
                : 'bg-slate-200/70 dark:bg-[#151F32] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Collapsible Secondary Filters */}
      {showFilters && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#111827] p-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-[#94A3B8] mb-1.5">
              Project Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#151F32] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
            >
              <option value="all">All Project Types</option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-[#94A3B8] mb-1.5">
              Project Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#151F32] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
            >
              <option value="all">All Statuses</option>
              {PROJECT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-[#94A3B8] mb-1.5">
              Technology / Language
            </label>
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#151F32] px-3 py-2 text-xs text-slate-900 dark:text-[#F8FAFC]"
            >
              <option value="all">All Technologies</option>
              {allTechs.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-12 text-center">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
            No matching projects found
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8] max-w-md mx-auto">
            Try clearing one or more filters or broadening your search terms.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5558E6] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
