import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  TrendingUp,
  Zap,
} from "lucide-react"

export const metadata = { title: "Mon | The Outworks" }

export default function MonPage() {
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
            href="https://github.com/guneet-xyz/mon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent inline-flex items-center gap-1.5 text-sm transition"
          >
            View on GitHub <ArrowUpRight size={14} />
          </a>
        </div>

        <span className="text-accent bg-accent/10 rounded-full px-3 py-1 text-xs">
          Distributed Monitoring
        </span>
        <h1 className="mt-4 mb-6 text-3xl font-bold sm:text-5xl md:text-6xl">
          Mon
        </h1>
        <p className="text-muted mb-4 text-sm">
          Project type: <span className="text-white">Open source</span>
        </p>
        <p className="text-muted mb-12 text-lg leading-relaxed">
          A TOML config declares what you care about — servers, websites,
          containers, repos — and a Bun agent (or a fleet of them) polls every
          minute, writes pings to Postgres, and a Next.js dashboard renders the
          results as a responsive grid of status tiles. Live config reloads, no
          restart.
        </p>

        {/* Content */}
        <div className="space-y-12">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Globe className="text-accent h-6 w-6" /> The Challenge
            </h2>
            <p className="text-muted leading-relaxed">
              Most teams stitch together Uptime Kuma, cron jobs, and a
              spreadsheet to track infrastructure health. Nothing covers hosts,
              websites, Docker containers, and GitHub repos in one place — and
              running distributed checks across multiple regions without
              standing up a SaaS usually means building something from scratch.
            </p>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Zap className="text-accent h-6 w-6" /> Our Approach
            </h2>
            <ul className="space-y-3">
              {[
                "Bun-based monorepo — agent, Next.js website, and Nextra docs — sharing a typed config schema and a Drizzle/Postgres data layer",
                "TOML config with Zod schema declares every monitor target and its expected behaviour, hot-reloaded by the website without a restart",
                "One agent or many — each authenticated with a token, all writing to the same database, so geographic checks come for free",
                "Per-tile renderer for each monitor type: host ping, HTTP, Docker container API, GitHub repo status, branded logo, and theme tiles",
                "`node-schedule` drives the polling loop; the schema uses prefixed tables (`mon_*`) so the database can be shared with other services",
                "Shipped as Docker images per app, deployed by SSH to any single host — no PaaS required",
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
                "One dashboard covers infrastructure, websites, containers, and repo state — no tab-switching",
                "Adding a check is a TOML edit, picked up live without restarting anything",
                "Multi-agent setup gives geographic monitoring without a SaaS bill",
                "Full self-hosted stack — no third-party dependencies, no usage limits",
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
                "Next.js 14",
                "React",
                "TypeScript",
                "Bun",
                "node-schedule",
                "Drizzle ORM",
                "PostgreSQL",
                "Zod",
                "TOML",
                "Docker",
                "Nextra",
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
            Need a custom monitoring or operations dashboard?
          </h2>
          <p className="text-muted mb-8">
            If your team&apos;s status is spread across five tools, we&apos;ll
            consolidate it into one self-hosted board.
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
