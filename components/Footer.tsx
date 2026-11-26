export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
        <p>© 2026 Huang Long Yin, Leo. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <span className="hidden text-xs text-slate-500 sm:inline">
            Built with Next.js &amp; Tailwind CSS
          </span>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
          >
            Back to top
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
