"use client";

import { useState } from "react";

interface Blog {
  url: string;
  title: string;
  content: string;
  date: string;
}

const blogs: Blog[] = [
  {
    url: "https://medium.com/@jballo/building-server-side-api-key-encryption-with-convex-and-node-js-crypto-29f69e0de8c6",
    title:
      "Building Server-Side API Key Encryption with Convex and Node.js Crypto",
    content:
      "A production-ready guide to securely encrypting user provided API keys with per user AES-256-GCM encryption and scrypt key derivation using Convex and Node.js—without ever storing plaintext secrets.",
    date: "Jan 2026",
  },
  {
    url: "https://medium.com/@jballo/evaluating-llm-responses-with-rag-and-deepeval-1e3e8889c177",
    title: "Evaluating LLM Responses with RAG and DeepEval",
    content:
      "Built a scalable API for evaluation 6+ LLM responses based off of scraped content",
    date: "Apr 2025",
  },
  {
    url: "https://medium.com/@jballo/building-an-efficient-image-generation-api-with-modal-fastapi-and-quantization-91e0f2000d05",
    title:
      "Building an Efficient Image Generation API with Modal, FastAPI, and Quantization",
    content:
      "Built a fast, scalable API for image creation in <2 seconds using Modal’s A100 GPUs",
    date: "Dec 2024",
  },
  {
    url: "https://medium.com/@jballo/building-a-context-driven-ai-answer-engine-with-next-js-puppeteer-cheerio-and-groq-676b9dd418bb",
    title:
      "Building a Context-Driven AI Answer Engine with Next.js, Puppeteer, Cheerio, and Groq",
    content:
      "Created a chatbot using Next.js, Puppeteer, Cheerio, and Groq for context rich responses",
    date: "Dec 2025",
  },
  {
    url: "https://medium.com/@jballo/capturing-and-sending-a-base64-image-for-ai-predictions-in-next-js-db8dceb84f7b",
    title: "Capturing and Sending a Base64 Image for AI Predictions in Next.js",
    content:
      "Captured images and OpenAI’s GPT -4o Mini for AI-driven food recognition",
    date: "Oct 2024",
  },
  {
    url: "https://medium.com/@jballo/the-geopolitical-implications-of-the-io-domain-disappearance-872b74696862",
    title: "The Geopolitical Implications of the .io Domain Disappearance",
    content:
      "Analyzed .io domain retirement’s impact on startups and infrastructure",
    date: "Oct 2024",
  },
];

export default function Blogs() {
  const [searchText, setSearchText] = useState<string>("");
  const matchingBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <input
          type="search"
          aria-label="Search blog posts"
          placeholder="Search for blog..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          className="h-10 w-full min-w-0 rounded-lg border border-border bg-white/[0.04] px-3.5 text-[15px] outline-none placeholder:text-muted-foreground focus-visible:border-foreground/60"
        />
        <button
          type="button"
          onClick={() => setSearchText("")}
          className="h-10 flex-none rounded-lg px-3 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:text-foreground"
        >
          Clear
        </button>
      </div>
      <div className="flex flex-col">
        {matchingBlogs.map((blog) => (
          <a
            key={blog.url}
            href={blog.url}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col gap-1.5 border-b border-border py-4 md:flex-row md:justify-between md:gap-8 md:py-[18px]"
          >
            <span className="flex min-w-0 flex-col gap-1.5">
              <span className="text-[15.5px] leading-[1.35] font-semibold">
                {blog.title}
              </span>
              <span className="text-sm leading-normal text-muted-foreground">
                {blog.content}
              </span>
            </span>
            <span className="text-[13px] whitespace-nowrap text-muted-foreground md:text-sm">
              {blog.date}
            </span>
          </a>
        ))}
        {matchingBlogs.length === 0 && (
          <p className="py-8 text-sm text-muted-foreground">
            No posts match that search.
          </p>
        )}
      </div>
    </section>
  );
}
