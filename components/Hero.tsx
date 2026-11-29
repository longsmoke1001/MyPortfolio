import Image from 'next/image';
import avatar from '@/public/images/avatar.jpg';

const stats = [
  { value: 'MScIT', label: 'PolyU · in progress' },
  { value: '2+', label: 'Shipped projects' },
  { value: 'Full-stack', label: '.NET + Next.js' },
];

const chips = [
  { label: '.NET 8', className: 'left-0 top-6', delay: '0s' },
  { label: 'Next.js', className: '-right-4 top-20', delay: '1.2s' },
  { label: 'Unity', className: '-left-2 bottom-16', delay: '2.1s' },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-slate-950 pb-20 pt-28 text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-32 h-[32rem] w-[32rem] animate-float-slow rounded-full bg-blue-600/25 blur-[120px]" />
        <div className="absolute -right-24 top-1/3 h-[28rem] w-[28rem] animate-float rounded-full bg-cyan-400/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-float-slow rounded-full bg-indigo-500/20 blur-[100px]" />
        <div className="hero-grid absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-slate-950 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 sm:gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span
            className="inline-flex animate-slide-up items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur"
            style={{ animationDelay: '40ms' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to internships & collaborations
          </span>

          <h1
            className="mt-6 animate-slide-up text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '120ms' }}
          >
            Huang Long Yin,
            <br />
            <span className="text-gradient">Leo</span>
          </h1>

          <p
            className="mt-6 animate-slide-up text-xl font-medium text-slate-200 sm:text-2xl"
            style={{ animationDelay: '200ms' }}
          >
            Full-Stack Developer
            <span className="mx-3 text-blue-400">/</span>
            <span className="text-slate-400">.NET &amp; Next.js</span>
          </p>

          <p
            className="mt-4 max-w-xl animate-slide-up text-base leading-relaxed text-slate-400 sm:text-lg"
            style={{ animationDelay: '280ms' }}
          >
            HKUST Physics graduate and PolyU MScIT student. I build clean APIs,
            thoughtful interfaces, and the occasional 2D platformer.
          </p>

          <div
            className="mt-10 flex animate-slide-up flex-wrap gap-4"
            style={{ animationDelay: '360ms' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-lg hover:shadow-blue-500/20"
            >
              View projects
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
            >
              Get in touch
            </a>
          </div>

          <dl
            className="mt-12 grid max-w-lg animate-slide-up grid-cols-3 gap-6 border-t border-white/10 pt-8"
            style={{ animationDelay: '440ms' }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-lg font-semibold text-white sm:text-xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-slate-500">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="relative order-first mx-auto animate-slide-up sm:order-none"
          style={{ animationDelay: '300ms' }}
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#22d3ee,#6366f1,#3b82f6)] opacity-50 blur-2xl"
            />
            <div className="relative rounded-full bg-linear-to-tr from-blue-500 via-cyan-400 to-indigo-500 p-1.5 shadow-2xl shadow-blue-900/40">
              <Image
                src={avatar}
                alt="Portrait of Huang Long Yin, Leo"
                width={420}
                height={420}
                priority
                sizes="(min-width: 1024px) 20rem, (min-width: 640px) 18rem, 8rem"
                className="h-32 w-32 rounded-full object-cover object-top sm:h-72 sm:w-72 lg:h-80 lg:w-80"
              />
            </div>

            {chips.map((chip) => (
              <span
                key={chip.label}
                className={`absolute hidden animate-float rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 shadow-lg backdrop-blur sm:block ${chip.className}`}
                style={{ animationDelay: chip.delay }}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500 transition-colors hover:text-slate-300 md:flex"
      >
        <span>Scroll to explore</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-slate-600 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-slate-400" />
        </span>
      </a>
    </section>
  );
}
