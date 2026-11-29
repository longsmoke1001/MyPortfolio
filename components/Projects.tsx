import Image from 'next/image';
import notesAppImage from '@/public/images/notes-app.png';
import littleKnightImage from '@/public/images/little-knight.jpg';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'Personal Notes App',
    description:
      'A full-stack notes app built to learn .NET 8 and Next.js end to end. I read and understood the majority of the codebase rather than treating AI-generated output as a black box, and used browser DevTools to debug API integration issues between the frontend and backend.',
    highlights: [
      'Learned the full stack by building it myself — ASP.NET Core controllers, EF Core models, JWT auth, React components, and Tailwind styling — and reading through the code to understand how each layer connects.',
      'Used the Network tab and console logs in DevTools to trace request/response flow and diagnose frontend-backend integration problems.',
    ],
    tech: [
      'React',
      'Next.js',
      'TypeScript',
      '.NET 8',
      'EF Core',
      'JWT',
      'Tailwind CSS',
    ],
    image: notesAppImage,
    imageAlt: 'Screenshot of the Personal Notes App interface',
    links: [
      {
        label: 'Backend GitHub',
        url: 'https://github.com/longsmoke1001/DotNetRepo',
      },
      {
        label: 'Frontend GitHub',
        url: 'https://github.com/longsmoke1001/nextjs-notes',
      },
      {
        label: 'Live demo',
        url: 'https://longsmoke1001.github.io/nextjs-notes/',
      },
    ],
  },
  {
    title: 'Little Knight',
    description:
      'A 2D roguelike game built with Unity. Players control a little knight, moving and attacking through levels, with a state-machine driven enemy AI and object pooling.',
    highlights: [
      'Used object pooling for enemy spawning to avoid GC spikes during combat.',
      'Implemented enemy AI as a state machine to keep behaviour changes localised and testable.',
    ],
    tech: ['Unity', 'C#', 'State Machine', 'Object Pooling'],
    image: littleKnightImage,
    imageAlt: 'Cover art for the Little Knight game',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/longsmoke1001/game-3-6.0',
      },
      {
        label: 'Play on itch.io',
        url: 'https://longsmoke1001.itch.io/little-knight',
      },
            {
        label: 'Demo video',
        url: 'https://www.youtube.com/watch?v=VL8Eis9kCTU',
      },
    ],
  },
  // {
  //   title: 'AI-Powered Reminder App',
  //   description:
  //     'A natural-language reminder system built with FastAPI and SQLAlchemy, using an LLM API to parse user input into structured reminder data. A background scheduler checks due reminders and sends them via Discord webhook, with support for recurring reminders.',
  //   highlights: [
  //     'Chose a polling-based scheduler over per-reminder timers to keep the system stateless; documented the trade-off between delivery latency and operational simplicity.',
  //   ],
  //   tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Discord.py', 'APScheduler', 'LLM API'],
  //   image: '/images/smart-reminder.png',
  //   imageAlt: 'Screenshot of the AI-Powered Reminder App Discord interface',
  //   links: [
  //     {
  //       label: 'GitHub',
  //       url: 'https://github.com/longsmoke1001/smart-reminder',
  //     },
  //   ],
  // },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Things I've built"
          />
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-900/10">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-slate-950/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {project.title}
                  </h3>
                  <div className="flex-1">
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-blue-100 text-blue-600">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-2.5 w-2.5"
                              aria-hidden="true"
                            >
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                          </span>
                          <span className="text-sm leading-relaxed text-slate-600">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-5">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
                      >
                        {link.label}
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        >
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* <Reveal delay={160}>
          <a
            href="https://github.com/longsmoke1001"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 flex items-center justify-between gap-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-5 transition hover:border-blue-300 hover:bg-blue-50/50"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">
                  More on GitHub
                </p>
                <p className="text-sm text-slate-500">
                  Experiments, coursework, and works in progress.
                </p>
              </div>
            </div>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 flex-none text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </Reveal> */}
      </div>
    </section>
  );
}
