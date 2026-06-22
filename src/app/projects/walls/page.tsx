import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Globe,
  TrendingUp,
  Zap,
} from "lucide-react"

export const metadata = { title: "Walls | The Outworks" }

export default function WallsPage() {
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
            href="https://github.com/janklabs/walls"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent inline-flex items-center gap-1.5 text-sm transition"
          >
            View on GitHub <ArrowUpRight size={14} />
          </a>
        </div>

        <span className="text-accent bg-accent/10 rounded-full px-3 py-1 text-xs">
          Web Application
        </span>
        <h1 className="mt-4 mb-6 text-3xl font-bold sm:text-5xl md:text-6xl">
          Walls
        </h1>
        <p className="text-muted mb-4 text-sm">
          Project type: <span className="text-white">Open source</span>
        </p>
        <p className="text-muted mb-12 text-lg leading-relaxed">
          A self-hosted wallpaper community in one Next.js 16 app: drag-and-drop
          uploads or URL imports, a masonry gallery that scales, passwordless
          magic-link auth, NSFW content controls, and an invite-only mode for
          closed communities.
        </p>

        {/* Content */}
        <div className="space-y-12">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Globe className="text-accent h-6 w-6" /> The Challenge
            </h2>
            <p className="text-muted leading-relaxed">
              Existing wallpaper sites are ad-laden and offer no community
              controls. A closed group wants its own gallery without standing up
              six separate services. Users expect modern UX — drag-and-drop,
              dark mode, magic-link login — without managing passwords or
              dealing with a heavyweight admin setup.
            </p>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <Zap className="text-accent h-6 w-6" /> Our Approach
            </h2>
            <ul className="space-y-3">
              {[
                "Next.js 16 App Router with React Server Components and Server Actions for every mutation — no separate API layer needed",
                "Drizzle ORM + Postgres + better-auth for passwordless magic-link login — no passwords to manage or reset",
                "Sharp pipeline resizes and optimises every upload before it reaches the gallery",
                "Masonry layout for arbitrary-aspect images, with NSFW filtering (None, Mild, All) gated per-user",
                "Invite-only mode with access-request flow and an admin dashboard for managing users, invites, and wallpapers",
                "shadcn/ui + Radix on Tailwind v4 for the front-end; dark and light theme out of the box",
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
                "One Next.js app replaces a stack of off-the-shelf services",
                "Magic-link auth removes the password reset support burden entirely",
                "Admins get bulk controls without leaving the site",
                "Closed communities can run their own gallery without trusting a third party",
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
                "Drizzle ORM",
                "PostgreSQL",
                "better-auth",
                "Sharp",
                "shadcn/ui",
                "Radix UI",
                "Tailwind CSS v4",
                "SMTP",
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
            Need a community-driven web app?
          </h2>
          <p className="text-muted mb-8">
            If you&apos;ve got a niche community that deserves its own home,
            we&apos;ll build it.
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
