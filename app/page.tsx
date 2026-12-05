import { ProjectsSection } from "@/components/projects-section";

const SKILLS = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Git & GitHub",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100">
      <header className="border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-mono text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            theofratos
          </a>
          <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
            <a
              href="#projects"
              className="text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Projects
            </a>
            <a
              href="#about"
              className="text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              About
            </a>
            <a
              href="https://github.com/theofratos"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section className="border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Developer Portfolio
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
            Building clean, thoughtful web applications.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">
            Hi, I&apos;m theofratos. I&apos;m exploring modern web development
            with Next.js, TypeScript, and Tailwind CSS—turning ideas into fast,
            accessible software.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
            >
              View Projects
            </a>
            <a
              href="https://github.com/theofratos"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-500 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-900"
            >
              GitHub Profile
            </a>
          </div>
        </section>

        <ProjectsSection />

        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-zinc-200/80 py-16 dark:border-zinc-800/80"
        >
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                About
              </p>
              <h2
                id="about-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
              >
                Core Stack
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Focused on learning strong fundamentals across frontend
                architecture, type safety, and responsive UI design.
              </p>
            </div>
            <ul
              className="flex flex-wrap content-start gap-2.5"
              aria-label="Core skills"
            >
              {SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center dark:text-zinc-400">
          <p>&copy; 2026 theofratos. Built with Next.js.</p>
          <a
            href="https://github.com/theofratos/personal-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-zinc-900 hover:underline dark:hover:text-zinc-100"
          >
            View repository on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
