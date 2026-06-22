import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  TrendingUp,
  Zap,
} from "lucide-react"

export const metadata = { title: "EasyShell | The Outworks" }

export default function EasyShellPage() {
  return (
    <main className="pt-24 pb-16">
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="mb-4 flex items-center justify-between gap-4">
          <Link
            href="/projects"
            className="text-muted hover:text-accent text-sm transition"
          >
            &larr; All Projects
          </Link>
          <a
            href="https://github.com/guneet-xyz/easyshell"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent inline-flex items-center gap-1.5 text-sm transition"
          >
            View on GitHub <ArrowUpRight size={14} />
          </a>
        </div>

        <span className="text-accent bg-accent/10 rounded-full px-3 py-1 text-xs">
          Full-Stack Platform
        </span>
        <h1 className="mt-4 mb-6 text-3xl font-bold sm:text-5xl md:text-6xl">
          EasyShell
        </h1>
        <p className="text-muted mb-4 text-sm">
          Project type: <span className="text-white">Open source</span>
        </p>
        <p className="text-muted mb-12 text-lg leading-relaxed">
          A multi-service platform where learners solve shell challenges in a
          real browser-based terminal. The front-end, a Go WebSocket session
          manager, a Node submission processor, and Docker-based testcase
          containers all coordinate so every keystroke and every assertion runs
          against a real shell — not a sandbox simulation.
        </p>

        {/* Content */}
        <div className="space-y-12">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Globe className="text-accent h-6 w-6" /> The Challenge
            </h2>
            <p className="text-muted leading-relaxed">
              Teaching shell commands with fake sandboxes fails the moment
              learners need to understand real session state. Real shells are
              stateful, concurrent, and dangerous — isolating each user&apos;s
              session, capturing terminal output reliably, and validating
              arbitrary commands against expected state at scale are genuinely
              hard problems that no off-the-shelf learning tool solves.
            </p>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Zap className="text-accent h-6 w-6" /> Our Approach
            </h2>
            <ul className="space-y-3">
              {[
                "pnpm monorepo with four apps — Next.js website, Go session manager, Node submission manager, and a Docker entrypoint — sharing a typed env contract",
                "Go WebSocket session manager that brokers real terminal I/O for each user, with per-session isolation so one learner can never affect another",
                "Submission manager spins up Docker containers from problem-defined testcase images, runs the candidate's commands, captures output, and scores it",
                "Problems authored as TOML configs with markdown instructions and reproducible testcase images — adding a new problem is a file write, not a platform change",
                "Drizzle + Postgres for users, problems, and attempts; NextAuth covering Discord, GitHub, Google, and email magic-links",
                "Deployable as a single Docker Compose stack locally and to Cloudflare Workers + OpenNext for the web tier",
              ].map((item) => (
                <li
                  key={item}
                  className="text-muted flex items-start gap-3 text-sm"
                >
                  <div className="bg-accent mt-1.5 h-2 w-2 flex-shrink-0 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <TrendingUp className="text-accent h-6 w-6" /> What It Achieved
            </h2>
            <ul className="space-y-3">
              {[
                "Every learner gets a real, isolated shell — not a transpiled sandbox",
                "Authors add a new problem by writing a TOML file and a testcase image — no platform changes required",
                "Submission scoring runs in real, disposable containers, so trick answers can't poison shared state",
                "One stack handles auth across four providers without per-environment glue",
              ].map((item) => (
                <li
                  key={item}
                  className="text-muted flex items-start gap-3 text-sm"
                >
                  <div className="bg-accent mt-1.5 h-2 w-2 flex-shrink-0 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Code className="text-accent h-6 w-6" /> Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js 16",
                "React 19",
                "TypeScript",
                "Go",
                "Node.js",
                "Python",
                "WebSockets",
                "Docker",
                "PostgreSQL",
                "Drizzle ORM",
                "NextAuth",
                "Tailwind CSS v4",
              ].map((tech) => (
                <span
                  key={tech}
                  className="bg-dark-card border-dark-border rounded-full border px-3 py-1 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-dark-card border-dark-border mt-16 rounded-3xl border p-6 text-center sm:p-8 md:p-12">
          <h2 className="mb-4 text-3xl font-bold">
            Want a custom learning or training platform?
          </h2>
          <p className="text-muted mb-8">
            If you&apos;ve got a domain where hands-on practice matters more
            than slideware, we can build the platform.
          </p>
          <Link
            href="/contact"
            className="bg-accent hover:bg-accent-dim inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-black transition"
          >
            Book a discovery call <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}
