const projects = [
  {
    title: "Project Alpha",
    description:
      "A full-stack web application built with Next.js and PostgreSQL. Features user authentication, real-time updates, and a responsive dashboard.",
    tags: ["Next.js", "PostgreSQL", "TypeScript"],
    link: "#",
  },
  {
    title: "Project Beta",
    description:
      "A CLI tool for automating development workflows. Scaffolds projects, manages configs, and integrates with popular services.",
    tags: ["Node.js", "CLI", "TypeScript"],
    link: "#",
  },
  {
    title: "Project Gamma",
    description:
      "An open-source library for data visualization. Lightweight, composable, and built with accessibility in mind.",
    tags: ["React", "D3", "Open Source"],
    link: "#",
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold tracking-tight">Projects</h1>
      <p className="mb-10 text-zinc-600 dark:text-zinc-400">
        A selection of things I&apos;ve built.
      </p>

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            className="rounded-lg border border-zinc-200 p-6 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
          >
            <h2 className="mb-2 text-xl font-semibold">{project.title}</h2>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
