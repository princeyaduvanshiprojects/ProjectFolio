import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProjectCard } from '../components/ProjectCard';
import { Avatar } from '../components/Avatar';

export function LandingPage() {
  const { projects, profiles, categories, contributors, reviews, currentUser } = useApp();

  const publicProjects = projects.filter((p) => !p.isDraft && p.visibility === 'Public');
  const featuredProjects = publicProjects.filter((p) => p.isFeatured).slice(0, 3);
  const flagship = featuredProjects[0] ?? publicProjects[0];
  const flagshipOwner = flagship ? profiles.find((p) => p.id === flagship.ownerId) : undefined;
  const acceptedAttributions = contributors.filter((c) => c.status === 'accepted').length;
  const featuredCreators = profiles.filter((p) => p.visibility === 'Public').slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 dark:border-[#263244] bg-white dark:bg-[#0B1020]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wide text-[#6366F1] dark:text-[#38BDF8]">
                Exclusively for engineering and technology students
              </p>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-[#F8FAFC] max-w-2xl [text-wrap:balance]">
                Your Projects Deserve to Be Discovered.
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#94A3B8] max-w-xl">
                A dedicated ecosystem where engineering students document real builds, credit every teammate fairly, and receive structured technical and community reviews.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5558E6] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to={currentUser ? '/dashboard?tab=new' : '/signup'}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#151F32] px-6 py-3 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] hover:border-slate-400 dark:hover:border-slate-600 transition-colors whitespace-nowrap shrink-0"
                >
                  Showcase Your Project
                </Link>
              </div>
            </div>

            {flagship && (
              <div className="lg:col-span-5 flex">
                <Link
                  to={`/projects/${flagship.slug}`}
                  className="group flex flex-col w-full rounded-xl border border-slate-200 dark:border-[#263244] bg-slate-50 dark:bg-[#151F32] overflow-hidden hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                >
                  <div className="relative flex-1 min-h-[240px] bg-slate-900 overflow-hidden">
                    {flagship.coverImageUrl && (
                      <img
                        src={flagship.coverImageUrl}
                        alt={flagship.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                      <div className="text-xs text-slate-200 flex items-center gap-2">
                        <span>Featured Student Build</span>
                        <span aria-hidden="true">·</span>
                        <span>{flagship.status}</span>
                      </div>
                      <h2 className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
                        {flagship.title}
                      </h2>
                      {flagshipOwner && (
                        <p className="mt-1.5 text-xs text-slate-300">
                          {flagshipOwner.fullName} · {flagshipOwner.qualification} · {flagshipOwner.institution}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* 4-Column Metrics Row below Hero Split */}
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-[#263244] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                {publicProjects.length}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                Published Student Builds
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                {acceptedAttributions}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                Verified Contributor Attributions
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                {reviews.length}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                Technical & Community Reviews
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                12+
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                Eligible Engineering Degrees
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                Featured Student Projects
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
                Academic capstones, hackathon prototypes, and open-source engineering systems.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6366F1] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse all builds</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(featuredProjects.length ? featuredProjects : publicProjects.slice(0, 3)).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 border-y border-slate-200 dark:border-[#263244] bg-white dark:bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
              How ProjectFolio Works
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
              Designed so meaningful academic, hardware, and software projects outlive semester submissions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="pt-4 border-t border-slate-200 dark:border-[#263244]">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                01. Build
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                Create academic projects, hackathon builds, hardware prototypes, or research tools—no mandatory GitHub link required.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-[#263244]">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                02. Showcase
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                Document the problem statement, architecture, how it works, tech stack, and competition outcomes in one structured page.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-[#263244]">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                03. Get Recognized
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                Invite teammates with verified roles. Attributions only become public once accepted by each contributor.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-[#263244]">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
                04. Discover & Connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                Receive separate technical and community reviews from fellow engineering students and follow builders across campuses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Categories */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                Explore Engineering Domains
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
                Browse projects organized by technical discipline rather than popularity alone.
              </p>
            </div>
            <Link
              to="/categories"
              className="text-sm font-medium text-[#6366F1] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0"
            >
              View all categories
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => {
              const count = publicProjects.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <Link
                  key={cat.id}
                  to={`/categories/${cat.slug}`}
                  className="group rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-5 hover:border-[#6366F1] dark:hover:border-[#38BDF8] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC] group-hover:text-[#6366F1] dark:group-hover:text-[#38BDF8] transition-colors">
                      {cat.name}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 dark:text-[#94A3B8] tabular-nums">
                      {count}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] line-clamp-2">
                    {cat.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why ProjectFolio & Featured Creators */}
      <section className="py-16 lg:py-20 border-t border-slate-200 dark:border-[#263244] bg-white dark:bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-14 border-b border-slate-200 dark:border-[#263244]">
            <div className="flex items-start gap-4">
              <div className="rounded-lg p-2.5 bg-[#6366F1]/10 text-[#6366F1] dark:text-[#38BDF8] shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Verified Contributor Attribution
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
                  Every teammate receives explicit credit for their engineering role after accepting their invitation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-lg p-2.5 bg-[#6366F1]/10 text-[#6366F1] dark:text-[#38BDF8] shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Dual Technical & Community Reviews
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
                  Evaluate architecture, code quality, and performance separately from problem solving and UX impact.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-lg p-2.5 bg-[#6366F1]/10 text-[#6366F1] dark:text-[#38BDF8] shrink-0">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  GitHub Never Mandatory
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8]">
                  Hardware prototypes, research papers, CAD systems, and confidential student MVPs belong here too.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
              Featured Student Builders
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
              Meet engineering and technology students sharing documented work across institutions.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredCreators.map((creator) => {
                const owned = publicProjects.filter((p) => p.ownerId === creator.id).length;
                const contrib = contributors.filter(
                  (c) => c.userId === creator.id && c.status === 'accepted'
                ).length;
                return (
                  <Link
                    key={creator.id}
                    to={`/u/${creator.username}`}
                    className="flex flex-col rounded-xl border border-slate-200 dark:border-[#263244] bg-slate-50 dark:bg-[#151F32] p-6 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar src={creator.avatarUrl} name={creator.fullName} size="lg" />
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F8FAFC] truncate">
                          {creator.fullName}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-[#94A3B8] truncate">
                          @{creator.username} · {creator.qualification}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-slate-600 dark:text-[#94A3B8] line-clamp-2 flex-1">
                      {creator.headline}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-[#263244] flex items-center justify-between text-xs text-slate-500 dark:text-[#94A3B8] tabular-nums">
                      <span>{creator.institution}</span>
                      <span>
                        {owned} builds · {contrib} contrib
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#6366F1] dark:text-[#38BDF8] mb-3">
            <CheckCircle2 className="h-4 w-4" />
            <span>Free for all eligible engineering & technology students</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] [text-wrap:balance]">
            Have something you&apos;ve built? Give it a place to be discovered.
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-[#94A3B8] max-w-2xl mx-auto">
            Publish your semester capstones, hackathon MVPs, and research prototypes with full credit for every team member.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={currentUser ? '/dashboard?tab=new' : '/signup'}
              className="rounded-lg bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5558E6] transition-colors whitespace-nowrap shrink-0"
            >
              {currentUser ? 'Publish a Project' : 'Create Student Account'}
            </Link>
            <Link
              to="/explore"
              className="rounded-lg border border-slate-300 dark:border-[#263244] bg-white dark:bg-[#151F32] px-6 py-3 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] hover:border-slate-400 dark:hover:border-slate-600 transition-colors whitespace-nowrap shrink-0"
            >
              Explore Showcase
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
