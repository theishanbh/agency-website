export type Project = {
  slug: string
  title: string
  client: string
  category: string
  description: string
  githubUrl?: string
}

export const projects: Project[] = [
  {
    slug: "alto-automation",
    title: "Alto Automation",
    client: "Skylets",
    category: "Automation & Scraping",
    description:
      "End-to-end scraping and upload pipeline for the Alto property platform, eliminating days of manual work across hundreds of properties in 15+ UK cities.",
  },
  {
    slug: "future-offshore",
    title: "Future Offshore",
    client: "Future Offshore",
    category: "Web Development",
    description:
      "Full corporate web presence for an offshore engineering firm. Designed, built, and deployed to the edge on Cloudflare Workers.",
  },
  {
    slug: "easyshell",
    title: "EasyShell",
    client: "Open source",
    category: "Full-Stack Platform",
    description:
      "Interactive shell-command learning platform with browser-based terminal sessions, Docker-orchestrated testcases, and a Go session manager - all wired into a Next.js front-end.",
    githubUrl: "https://github.com/guneet-xyz/easyshell",
  },
  {
    slug: "mon",
    title: "Mon",
    client: "Open source",
    category: "Distributed Monitoring",
    description:
      "Self-hosted status board that polls hosts, websites, Docker containers, and GitHub repos every minute from a distributed Bun agent and renders the results as a live tile grid.",
    githubUrl: "https://github.com/guneet-xyz/mon",
  },
  {
    slug: "kubolt",
    title: "Kubolt",
    client: "Open source",
    category: "Infrastructure Tooling",
    description:
      "Single-binary Go CLI that replaces ad-hoc Helm scripts with DAG-resolved parallel installs, interrupt-safe PVC and Postgres backups, and a TUI you can drop straight into CI.",
    githubUrl: "https://github.com/guneet-xyz/kubolt",
  },
  {
    slug: "easyrice",
    title: "EasyRice",
    client: "Open source",
    category: "Developer Tooling",
    description:
      "Cross-platform Go binary that replaces GNU stow and a stack of install scripts with a single declarative dotfile manager - profiles, dependencies, state tracking, and safe uninstalls included.",
    githubUrl: "https://github.com/guneet-xyz/easyrice",
  },
  {
    slug: "walls",
    title: "Walls",
    client: "Open source",
    category: "Web Application",
    description:
      "Self-hosted wallpaper sharing platform - masonry gallery, magic-link auth, NSFW filters, invite-only mode, and an admin dashboard - all in one Next.js 16 app.",
    githubUrl: "https://github.com/janklabs/walls",
  },
  {
    slug: "pgui",
    title: "PGUI",
    client: "Open source",
    category: "Developer Tooling",
    description:
      "Zero-config web UI for browsing Postgres databases - point it at any number of servers via env vars and it auto-discovers everything, read-only by default.",
    githubUrl: "https://github.com/janklabs/pgui",
  },
  {
    slug: "crui",
    title: "CRUI",
    client: "Open source",
    category: "Developer Tooling",
    description:
      "Read-only web UI for browsing any Docker container registry - repositories, tags, manifests, and layer details - with optional auth and a single-container deploy.",
    githubUrl: "https://github.com/janklabs/crui",
  },
]
