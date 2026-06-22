import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  TrendingUp,
  Zap,
} from "lucide-react"

export const metadata = { title: "PGUI | The Outworks" }

export default function PGUIPage() {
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
            href="https://github.com/janklabs/pgui"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent inline-flex items-center gap-1.5 text-sm transition"
          >
            View on GitHub <ArrowUpRight size={14} />
          </a>
        </div>

        <span className="text-accent bg-accent/10 rounded-full px-3 py-1 text-xs">
          Developer Tooling
        </span>
        <h1 className="mt-4 mb-6 text-3xl font-bold sm:text-5xl md:text-6xl">
          PGUI
        </h1>
        <p className="text-muted mb-4 text-sm">
          Project type: <span className="text-white">Open source</span>
        </p>
        <p className="text-muted mb-12 text-lg leading-relaxed">
          Most Postgres GUIs want a desktop install, a saved-connections file,
          and write access. PGUI is the opposite: one Docker container,
          connection details as env vars, read-only enforced at the pool, and
          auto-discovery of every non-template database on every server you give
          it.
        </p>

        {/* Content */}
        <div className="space-y-12">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Globe className="text-accent h-6 w-6" /> The Challenge
            </h2>
            <p className="text-muted leading-relaxed">
              Engineers want a quick browse of a Postgres instance without
              installing pgAdmin or risking accidental writes. Multi-server
              setups — staging, production, analytics — need one UI that covers
              all of them. New joiners shouldn&apos;t have to configure anything
              to get started.
            </p>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Zap className="text-accent h-6 w-6" /> Our Approach
            </h2>
            <ul className="space-y-3">
              {[
                "Next.js 16 App Router with Server Components running all database queries server-side — no credentials ever reach the browser",
                "All configuration via environment variables (DB_1_HOST, DB_1_USERNAME, …) — the same image works in any environment without a config file",
                "pg connection pool with read-only mode enforced at connection time — no destructive query can leak through",
                "Auto-discovery via information_schema finds every non-template database, schema, table, and column on each server",
                "shadcn/ui + Radix + Tailwind v4 with dark and light theme",
                "Ships as a single Docker container with zero external dependencies",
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
                "Onboarding a new joiner takes one env var, not a manual",
                "Safe by default — no GUI tool can accidentally write to the database",
                "One container covers every Postgres instance the team uses",
                "Every page is a server-rendered Postgres query — no client-side ORM, no schema sync step",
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
                "pg",
                "PostgreSQL",
                "shadcn/ui",
                "Radix UI",
                "Tailwind CSS v4",
                "Docker",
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
            Need a custom internal tool?
          </h2>
          <p className="text-muted mb-8">
            If your team needs a small, focused web app that wires straight into
            existing systems, we&apos;ll build it.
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
