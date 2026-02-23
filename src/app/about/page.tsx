export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-6 text-4xl font-bold tracking-tight">About</h1>

      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Hi! I&apos;m Muly — a software developer who enjoys building things
          for the web.
        </p>

        <h2 className="mt-10 mb-4 text-2xl font-semibold">Background</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          I&apos;m passionate about creating well-crafted software. I work
          primarily with TypeScript, React, and Node.js, and I&apos;m always
          exploring new tools and technologies.
        </p>

        <h2 className="mt-10 mb-4 text-2xl font-semibold">What I Do</h2>
        <ul className="list-disc space-y-2 pl-6 text-zinc-600 dark:text-zinc-400">
          <li>Build full-stack web applications</li>
          <li>Design and implement APIs</li>
          <li>Contribute to open-source projects</li>
          <li>Write about development and technology</li>
        </ul>

        <h2 className="mt-10 mb-4 text-2xl font-semibold">Get in Touch</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Feel free to reach out on{" "}
          <a
            href="https://github.com"
            className="font-medium text-zinc-900 underline dark:text-zinc-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          or{" "}
          <a
            href="https://twitter.com"
            className="font-medium text-zinc-900 underline dark:text-zinc-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            Twitter
          </a>
          .
        </p>
      </div>
    </div>
  );
}
