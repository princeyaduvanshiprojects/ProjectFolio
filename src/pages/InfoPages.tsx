import { Link } from 'react-router-dom';

export function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="border-b border-slate-200 dark:border-[#263244] pb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          How ProjectFolio Works
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-[#94A3B8]">
          Built around one principle: projects should speak louder than profiles.
        </p>
      </div>

      <div className="space-y-8">
        <section className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
            01. Verify Student Eligibility
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            Students enrolled in or graduated from B.Tech, B.E., M.Tech, M.E., BCA, MCA, Diploma Engineering, or B.Sc. CS/IT/AI/Data Science/Cybersecurity programs register with personal or institutional email addresses.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
            02. Document Builds Without Mandatory GitHub
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            Capture the problem statement, proposed solution, architecture, hardware/software stack, and competition outcomes. External repository links are optional so robotics, PCB, and research projects receive equal visibility.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
            03. Fair, Accepted Contributor Recognition
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            Project leads invite teammates by username or email and describe their role. Attributions stay private until each contributor accepts, preventing unverified claims.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
            04. Separate Technical & Community Reviews
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            Peers evaluate Code Quality, Architecture, Performance, Security, and Documentation separately from Innovation, Usefulness, and Presentation. Self-reviews are blocked automatically.
          </p>
        </section>
      </div>

      <div>
        <Link
          to="/explore"
          className="inline-flex rounded-lg bg-[#6366F1] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Explore Projects
        </Link>
      </div>
    </div>
  );
}

export function StaticPolicyPage({
  title,
  subtitle,
  sections,
}: {
  title: string;
  subtitle: string;
  sections: Array<{ heading: string; body: string }>;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
      <div className="border-b border-slate-200 dark:border-[#263244] pb-6">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-[#F8FAFC]">{title}</h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">{subtitle}</p>
      </div>

      <div className="space-y-6">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F8FAFC]">
              {s.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
              {s.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
