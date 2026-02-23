import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">
          {post.meta.title}
        </h1>
        <p className="text-sm text-zinc-500">{post.meta.date}</p>
      </header>

      <article className="prose prose-zinc dark:prose-invert max-w-none">
        <MDXRemote source={post.content} />
      </article>
    </div>
  );
}
