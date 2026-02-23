import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

const featuredProjects = [
  {
    title: "Project Alpha",
    description: "A full-stack web application built with Next.js and PostgreSQL.",
    href: "/projects",
  },
  {
    title: "Project Beta",
    description: "A CLI tool for automating development workflows.",
    href: "/projects",
  },
];

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <section className="mb-16">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">
          Hey, I&apos;m Muly
        </h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          I build things for the web. Welcome to my corner of the internet where
          I share my projects and write about what I&apos;m learning.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">
          Featured Projects
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="rounded-lg border border-zinc-200 p-5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <h3 className="mb-2 font-semibold">{project.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">
          Recent Posts
        </h2>
        <ul className="flex flex-col gap-4">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block rounded-lg border border-zinc-200 p-5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
              >
                <h3 className="mb-1 font-semibold">{post.title}</h3>
                <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-500">
                  {post.date}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {post.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
