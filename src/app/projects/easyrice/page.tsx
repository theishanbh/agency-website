import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  TrendingUp,
  Zap,
} from "lucide-react"

export const metadata = { title: "EasyRice | The Outworks" }

export default function EasyRicePage() {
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
            href="https://github.com/guneet-xyz/easyrice"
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
          EasyRice
        </h1>
        <p className="text-muted mb-4 text-sm">
          Project type: <span className="text-white">Open source</span>
        </p>
        <p className="text-muted mb-12 text-lg leading-relaxed">
          Dotfile setups always end the same way: a folder of scripts, a
          half-broken stow invocation, and no idea what&apos;s actually
          symlinked. EasyRice replaces that with one Go binary, a TOML manifest,
          and a JSON state file — so installs, profile switches, and uninstalls
          are reproducible across Linux, macOS, and Windows.
        </p>

        {/* Content */}
        <div className="space-y-12">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Globe className="text-accent h-6 w-6" /> The Challenge
            </h2>
            <p className="text-muted leading-relaxed">
              GNU stow doesn&apos;t understand profiles. Install scripts drift
              across machines over time. Nobody tracks which symlinks they
              created, so uninstalls leave debris scattered across the
              filesystem. And Windows users are left out entirely — most dotfile
              tools treat cross-platform support as an afterthought.
            </p>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Zap className="text-accent h-6 w-6" /> Our Approach
            </h2>
            <ul className="space-y-3">
              {[
                "Single Go binary — one download, no runtime dependencies, ships for Linux, macOS, and Windows on amd64 and arm64",
                "rice.toml declares packages, dependencies, profiles, and per-target symlink paths — the only source of truth for the entire setup",
                "Profile resolution combines hostname matching with explicit --profile overrides and fallback chains",
                "JSON state file records every symlink the tool created, so uninstalls are exact and never touch files the user placed themselves",
                "Cross-platform symlink layer abstracts POSIX symlinks vs Windows junctions and symlinks behind a single interface",
                "rice doctor walks the state and reports broken links, drift, and orphaned targets",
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
                "One manifest replaces an entire folder of bash install scripts",
                "Profile switches — work, home, server — are a single flag",
                "Uninstalls always leave the system exactly as it was before the install",
                "Windows users get first-class support, not an afterthought",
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
                "TOML",
                "JSON",
                "Cobra CLI",
                "Cross-platform symlinks",
                "SHA-256",
                "Shell installer",
                "PowerShell installer",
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
            Have a cross-platform CLI you need built?
          </h2>
          <p className="text-muted mb-8">
            We build small, portable command-line tools that just work — Linux,
            macOS, and Windows from day one.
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
