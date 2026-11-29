import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const highlights = [
  'Backend APIs with .NET 8, EF Core, and JWT auth',
  'Frontend interfaces with React, Next.js, and TypeScript',
  'Deployment through Azure and GitHub Actions',
];

const education = [
  {
    school: 'The Hong Kong Polytechnic University',
    detail: 'MSc in Information Technology',
    period: '2026 to 2029 (in progress)',
  },
  {
    school: 'The Hong Kong University of Science and Technology',
    detail: 'BSc in Physics · Second Class Honours, Division I',
    period: 'Graduated',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24 px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="About me"
            title="From physics to full-stack"
            description="I like understanding how things work, then building them well, whether that is a database schema, a UI, or a game mechanic."
          />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal delay={80}>
            <div className="space-y-5 text-slate-600">
              <p className="leading-relaxed">
                I studied physics because I wanted to understand how things work. I ended up building software for the same reason — a database schema, an API, a UI, or a game mechanic, the appeal is the same: figure out the structure, then make it work.
              </p>
              <p className="leading-relaxed">
                I'm currently pursuing an MSc in IT at PolyU while building projects end to end. I work across the stack — designing REST APIs and data models on the backend, building interfaces on the frontend — but I care most about the part that's hardest to see: the decisions behind the code. Why this pagination strategy, why this entry point, why this trade-off. That's what I want to get better at, and what I want to talk about.
              </p>

              <ul className="space-y-3 pt-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3"
                        aria-hidden="true"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="text-sm leading-relaxed text-slate-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4">
                {['Hong Kong', 'Open to remote', 'English · Cantonese · Mandarin'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M22 10L12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
                  </svg>
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  Education
                </h3>
              </div>

              <ol className="relative mt-7 space-y-7 border-l border-slate-200 pl-6">
                {education.map((item) => (
                  <li key={item.school} className="relative">
                    <span className="absolute -left-[1.9rem] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-500 ring-4 ring-blue-100" />
                    <p className="text-sm font-semibold text-slate-900">
                      {item.school}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                      {item.period}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-xl border border-blue-100 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  Currently
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Deepening my foundations in software engineering while
                  building side projects end to end.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
