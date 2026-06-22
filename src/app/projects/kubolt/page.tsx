import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  TrendingUp,
  Zap,
} from "lucide-react"

export const metadata = { title: "Kubolt | The Outworks" }

export default function KuboltPage() {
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
            href="https://github.com/guneet-xyz/kubolt"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent inline-flex items-center gap-1.5 text-sm transition"
          >
            View on GitHub <ArrowUpRight size={14} />
          </a>
        </div>

        <span className="text-accent bg-accent/10 rounded-full px-3 py-1 text-xs">
          Infrastructure Tooling
        </span>
        <h1 className="mt-4 mb-6 text-3xl font-bold sm:text-5xl md:text-6xl">
          Kubolt
        </h1>
        <p className="text-muted mb-4 text-sm">
          Project type: <span className="text-white">Open source</span>
        </p>
        <p className="text-muted mb-12 text-lg leading-relaxed">
          Most teams manage Helm-based clusters with a tangle of shell scripts.
          Kubolt is one Go binary that reads a YAML manifest, resolves
          dependencies into a DAG, runs installs and backups in parallel, and
          stays safe under Ctrl-C — with a Bubble Tea TUI for humans and
          plain-line output for CI.
        </p>

        {/* Content */}
        <div className="space-y-12">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Globe className="text-accent h-6 w-6" /> The Challenge
            </h2>
            <p className="text-muted leading-relaxed">
              Helm shell scripts grow into untraceable trees. PVC backups via
              kubectl exec are easy to corrupt if interrupted mid-run. Teams
              need parallel installs that still respect dependency order — and
              CI pipelines and humans want completely different output from the
              same tool.
            </p>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Zap className="text-accent h-6 w-6" /> Our Approach
            </h2>
            <ul className="space-y-3">
              {[
                "Single Go binary — no runtime dependencies beyond kubectl, helm, ssh, and tar — drop it on any operator's laptop or CI runner",
                "Declarative kubolt.yaml manifest declares apps, dependencies, and per-app backup config (filesystem or pg_dump)",
                "Topological sort + semaphore-gated parallel execution — installs that can run in parallel do, the rest wait for their dependencies",
                "Interrupt-safe PVC backups: scales replicas to 0, streams tar over SSH, restores replica counts on SIGINT/SIGTERM no matter where the run was killed",
                "Postgres backups discover the database from the container's env vars and run pg_dump via kubectl exec",
                "Dual renderer — Bubble Tea v2 TUI for interactive runs, plain prefixed lines for CI logs — same binary, same flags",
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
                "Tens of Helm shell scripts collapse into one manifest the whole team can read and review",
                "Parallel installs that respect dependencies cut deploy time without manual orchestration",
                "Backups are safe to Ctrl-C — cluster state is always restored, no matter when the interrupt arrives",
                "The same binary runs interactively and in CI without flag gymnastics",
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
                "Go",
                "Bubble Tea v2",
                "Helm",
                "kubectl",
                "SSH",
                "tar",
                "pg_dump",
                "YAML",
                "Goroutines",
                "Semaphore concurrency",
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
            Need a custom CLI for your team&apos;s infrastructure?
          </h2>
          <p className="text-muted mb-8">
            If your team&apos;s runbook is twenty bash scripts, we&apos;ll fold
            it into one tested binary.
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
