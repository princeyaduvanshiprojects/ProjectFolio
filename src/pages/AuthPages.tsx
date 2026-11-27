import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { AcademicQualification } from '../types/projectfolio';

const QUALIFICATIONS: AcademicQualification[] = [
  'B.Tech',
  'B.E.',
  'M.Tech',
  'M.E.',
  'Diploma Engineering',
  'BCA',
  'MCA',
  'B.Sc. Computer Science',
  'B.Sc. Information Technology',
  'B.Sc. Data Science',
  'B.Sc. Artificial Intelligence',
  'B.Sc. Cybersecurity',
  'Other Engineering / Technology',
];

export function LoginPage() {
  const { loginByEmail, loginAsDemoUser, profiles } = useApp();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const ok = loginByEmail(identifier);
    if (!ok) {
      setError('No student account found for that email or username.');
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:py-20">
      <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-7">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Sign in to ProjectFolio
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
          Access your student dashboard, published builds, and contributor invitations.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email or Username
            </label>
            <input
              required
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. aaravsharma or aarav.sharma@student.edu"
              className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC]"
            />
          </div>

          {error && <p className="text-xs text-rose-500">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5558E6] transition-colors"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-[#263244]">
          <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8] mb-3">
            Quick Demo Student Accounts
          </p>
          <div className="grid grid-cols-1 gap-2">
            {profiles.slice(0, 2).map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  loginAsDemoUser(u.id);
                  navigate('/dashboard');
                }}
                className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3.5 py-2 text-left text-xs hover:border-[#6366F1] transition-colors"
              >
                <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">{u.fullName}</span>
                <span className="text-slate-500 dark:text-[#94A3B8]">{u.qualification}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-600 dark:text-[#94A3B8]">
          New engineering student?{' '}
          <Link to="/signup" className="font-semibold text-[#6366F1] dark:text-[#38BDF8] hover:underline">
            Register and verify eligibility
          </Link>
        </p>
      </div>
    </div>
  );
}

export function SignupPage() {
  const { registerStudent } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [qualification, setQualification] = useState<AcademicQualification>('B.Tech');
  const [institution, setInstitution] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [academicYear, setAcademicYear] = useState('3rd Year');
  const [graduationYear, setGraduationYear] = useState(2028);
  const [headline, setHeadline] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!acceptedTerms) {
      setError('Please confirm that you are an engineering or technology student and accept platform terms.');
      return;
    }
    const res = registerStudent({
      fullName,
      email,
      username,
      qualification,
      institution,
      specialization,
      academicYear,
      graduationYear,
      headline,
    });
    if (!res.ok) {
      setError(res.error ?? 'Registration failed');
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <div className="rounded-xl border border-slate-200 dark:border-[#263244] bg-white dark:bg-[#151F32] p-7">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
          Join ProjectFolio
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">
          Complete your student eligibility profile. Personal and institutional emails are both accepted.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Priya Patel"
                className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Unique Username
              </label>
              <input
                required
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="priyapatel"
                className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Email Address (Personal or College Email)
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Academic Qualification
              </label>
              <select
                value={qualification}
                onChange={(e) => setQualification(e.target.value as AcademicQualification)}
                className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
              >
                {QUALIFICATIONS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Specialization / Branch
              </label>
              <input
                required
                type="text"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="Computer Science & Engineering"
                className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Institution / University Name
            </label>
            <input
              required
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="e.g. NIT Surathkal"
              className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Current Academic Year
              </label>
              <select
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Graduate">Graduate / Alumni</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Graduation Year
              </label>
              <input
                required
                type="number"
                min={2020}
                max={2034}
                value={graduationYear}
                onChange={(e) => setGraduationYear(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Technical Headline (Optional)
            </label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. Embedded Systems & Computer Vision Builder"
              className="w-full rounded-lg border border-slate-300 dark:border-[#263244] bg-slate-50 dark:bg-[#0B1020] px-3 py-2 text-sm text-slate-900 dark:text-[#F8FAFC]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-[#94A3B8]">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 rounded border-slate-300"
            />
            <span>
              I declare that I am currently enrolled in or have completed an eligible engineering or technology academic program and accept ProjectFolio&apos;s community terms.
            </span>
          </label>

          {error && <p className="text-xs text-rose-500">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5558E6] transition-colors"
          >
            Create Student Account
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-600 dark:text-[#94A3B8]">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-[#6366F1] dark:text-[#38BDF8] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
