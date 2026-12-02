import Link from "next/link";

interface RecentPost {
  url: string;
  title: string;
  blurb: string;
  date: string;
}

const recentPosts: RecentPost[] = [
  {
    url: "https://medium.com/@jballo/building-server-side-api-key-encryption-with-convex-and-node-js-crypto-29f69e0de8c6",
    title:
      "Building Server-Side API Key Encryption with Convex and Node.js Crypto",
    blurb:
      "A production-ready guide to securely encrypting user provided API keys with per user AES-256-GCM encryption and scrypt key derivation using Convex and Node.js—without ever storing plaintext secrets.",
    date: "Jan 2026",
  },
  {
    url: "https://medium.com/@jballo/evaluating-llm-responses-with-rag-and-deepeval-1e3e8889c177",
    title: "Evaluating LLM Responses with RAG and DeepEval",
    blurb:
      "Built a scalable API for evaluation 6+ LLM responses based off of scraped content",
    date: "Apr 2025",
  },
];

export default function RecentBlogs() {
  return (
    <section id="writing" className="flex flex-col">
      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-2">
        <h2 className="font-serif text-[28px] leading-[1.1] lg:text-3xl">
          Recent Posts
        </h2>
        <Link href="/blog" className="text-sm underline underline-offset-4">
          All posts →
        </Link>
      </div>
      {recentPosts.map((post) => (
        <a
          key={post.url}
          href={post.url}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col gap-1.5 border-b border-border py-3.5 md:flex-row md:justify-between md:gap-8 md:py-[18px]"
        >
          <span className="flex min-w-0 flex-col gap-1.5">
            <span className="text-[15px] leading-[1.35] font-semibold md:text-[15.5px]">
              {post.title}
            </span>
            <span className="hidden text-sm leading-normal text-muted-foreground md:block">
              {post.blurb}
            </span>
          </span>
          <span className="text-[13px] whitespace-nowrap text-muted-foreground md:text-sm">
            {post.date}
          </span>
        </a>
      ))}
    </section>
  );
}
