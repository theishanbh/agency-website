import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  TrendingUp,
  Zap,
} from "lucide-react"

export const metadata = { title: "CRUI | The Outworks" }

export default function CruiPage() {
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
            href="https://github.com/janklabs/crui"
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
          CRUI
        </h1>
        <p className="text-muted mb-4 text-sm">
          Project type: <span className="text-white">Open source</span>
        </p>
        <p className="text-muted mb-12 text-lg leading-relaxed">
          Container registries are easy to push to and painful to browse. CRUI
          is a thin, read-only web UI over the Docker Registry V2 API — browse
          repositories, list tags, inspect manifests, drill into layer digests —
          with optional auth and a single Docker container to deploy.
        </p>

        {/* Content */}
        <div className="space-y-12">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Globe className="text-accent h-6 w-6" /> The Challenge
            </h2>
            <p className="text-muted leading-relaxed">
              Poking around a private registry usually means running curl
              against the V2 API or paying for a hosted registry UI. Teams want
              a small, browse-only tool that works against any V2-compliant
              registry without granting write access or standing up a
              full-featured registry frontend.
            </p>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Zap className="text-accent h-6 w-6" /> Our Approach
            </h2>
            <ul className="space-y-3">
              {[
                "Next.js 16 App Router with Server Components calling the Docker Registry V2 API server-side — credentials never reach the browser",
                "Optional session-based auth — works against public registries by default, prompts for credentials when the registry requires them",
                "Manifest browser parses the OCI image spec and surfaces layer digests, sizes, and media types",
                "Vitest for unit and component tests, Playwright for end-to-end registry browsing flows",
                "shadcn/ui + Radix + Tailwind v4 with dark mode",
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
                'One container replaces "ssh in and curl the registry API"',
                "Safe by design — the UI literally cannot write to the registry",
                "Works against any V2-compliant registry, public or private",
                "Covered by Playwright tests so registry-browsing behaviour doesn't regress",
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
                "Docker Registry V2 API",
                "Vitest",
                "Playwright",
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
            Need a focused developer tool built in days, not months?
          </h2>
          <p className="text-muted mb-8">
            If there&apos;s a small internal pain point eating your team&apos;s
            time, we&apos;ll ship a fix.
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
