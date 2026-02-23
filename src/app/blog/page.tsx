import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold tracking-tight">Blog</h1>
      <p className="mb-10 text-zinc-600 dark:text-zinc-400">
        Thoughts on development, tech, and things I&apos;m learning.
      </p>

      <ul className="flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="block rounded-lg border border-zinc-200 p-5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <h2 className="mb-1 text-lg font-semibold">{post.title}</h2>
              <p className="mb-2 text-sm text-zinc-500">{post.date}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {post.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
