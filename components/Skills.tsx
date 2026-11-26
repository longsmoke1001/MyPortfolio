import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const categories = [
  {
    title: 'Backend',
    description: 'APIs, data, and authentication.',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </>
    ),
    skills: [
      'C# / .NET 8',
      'ASP.NET Core',
      'Entity Framework Core',
      'JWT Authentication',
      'RESTful APIs',
      'SQLite / PostgreSQL',
    ],
  },
  {
    title: 'Frontend',
    description: 'Interfaces that feel fast and clear.',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
      </>
    ),
    skills: [
      'React 19',
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS',
      'React Router',
      'Axios / fetch',
    ],
  },
  {
    title: 'Tools',
    description: 'The workflow around the code.',
    icon: (
      <>
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.9-.8-.8-2.9 2.1-2.1z" />
      </>
    ),
    skills: [
      'Git / GitHub',
      'GitHub Actions',
      'Azure App Service',
      'Unity',
      'VS Code',
    ],
  },
];

const marqueeItems = [
  'C#',
  '.NET 8',
  'ASP.NET Core',
  'EF Core',
  'React 19',
  'Next.js 16',
  'TypeScript',
  'Tailwind CSS',
  'PostgreSQL',
  'Azure',
  'GitHub Actions',
  'Unity',
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-50 py-24 px-6"
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Tech stack"
            title="Tools I reach for"
            description="A practical stack I use to take an idea from a blank folder to something people can open in a browser."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.title} delay={index * 90}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    {category.icon}
                  </svg>
                </span>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors group-hover:border-blue-100 group-hover:bg-blue-50/50"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={120}>
        <div className="marquee marquee-mask relative mt-16 overflow-hidden py-3">
          <div className="marquee-track flex w-max animate-marquee">
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {marqueeItems.map((item) => (
                  <span
                    key={`${group}-${item}`}
                    className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
