import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProjectCard } from '../components/ProjectCard';

export function CategoriesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { categories, projects } = useApp();

  const publicProjects = projects.filter((p) => !p.isDraft && p.visibility === 'Public');
  const activeCategory = slug ? categories.find((c) => c.slug === slug) : undefined;

  if (slug && activeCategory) {
    const catProjects = publicProjects.filter((p) => p.categorySlug === activeCategory.slug);
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Categories</span>
        </Link>

        <div className="mt-4 pb-8 border-b border-slate-200 dark:border-[#263244]">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            {activeCategory.name}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] max-w-2xl">
            {activeCategory.description}
          </p>
        </div>

        {catProjects.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-10 text-center">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
              No published builds in {activeCategory.name} yet
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
              Be the first student to showcase a build in this engineering category.
            </p>
            <Link
              to="/dashboard?tab=new"
              className="mt-5 inline-flex rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5558E6] transition-colors"
            >
              Showcase a Project
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="pb-8 border-b border-slate-200 dark:border-[#263244]">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
          Project Categories
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
          Discover engineering and technology projects across specialized academic domains.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const count = publicProjects.filter((p) => p.categorySlug === cat.slug).length;
          return (
            <Link
              key={cat.id}
              to={`/categories/${cat.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6 hover:border-[#6366F1] dark:hover:border-[#38BDF8] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] group-hover:text-[#6366F1] dark:group-hover:text-[#38BDF8] transition-colors">
                    {cat.name}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8] tabular-nums">
                    {count} {count === 1 ? 'build' : 'builds'}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                  {cat.description}
                </p>
              </div>
              <div className="mt-5 text-xs font-medium text-[#6366F1] dark:text-[#38BDF8]">
                Browse domain →
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
