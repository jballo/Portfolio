import Image from "next/image";

interface Project {
  title: string;
  description: string;
  imageUrl: string;
  technologes: string[];
  website?: string;
  source?: string;
  pullRequests?: string[];
}

const projects: Project[] = [
  {
    title: "Camino",
    description: "Turn GitHub issues into grounded implementation briefs",
    imageUrl: "https://img.youtube.com/vi/lJYV6SQDckY/maxresdefault.jpg",
    technologes: [
      "nextjs",
      "tailwind",
      "fastapi",
      "langgraph",
      "postgresql",
      "pgvector",
      "docker",
      "clerk",
    ],
    website: "https://www.camino.zone/",
    source: "https://github.com/jballo/camino",
  },
  {
    title: "Nous-core (Open Source)",
    description:
      "Merged Moonshot Kimi and Zhipu GLM model providers into an open-source agent OS",
    imageUrl: "https://opengraph.githubassets.com/1/orthogonalhq/nous-core",
    technologes: ["typescript"],
    source: "https://github.com/orthogonalhq/nous-core",
    pullRequests: [
      "https://github.com/orthogonalhq/nous-core/pull/398",
      "https://github.com/orthogonalhq/nous-core/pull/429",
    ],
  },
  {
    title: "Vallm.chat",
    description: "Powerful multi-model chat and conversation branching",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlqnnUyJ08GUEp2ln0mCo47Jz8krwuKeaSt13V",
    technologes: [
      "nextjs",
      "tailwind",
      "convex",
      "vercelai",
      "uploadthing",
      "clerk",
    ],
    source: "https://github.com/jballo/vallm.chat",
  },
  {
    title: "VALLM",
    description: "LLM Evaluation on real web/scraped content",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlGku9W2Krfb4VW5x78FhpSNPz9asRimtvlD1n",
    technologes: [
      "nextjs",
      "tailwind",
      "postgresql",
      "flask",
      "firecrawl",
      "clerk",
    ],
    website: "https://www.vallm.app/",
    source: "https://github.com/jballo/VALLM",
  },
  {
    title: "Pentagram",
    description: "AI Image Generating Social Media Platform",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlQAerjvpGmT9kofx7raLwEetAbNMGshI4KFDC",
    technologes: ["nextjs", "tailwind", "postgresql", "modal", "fastapi"],
    source: "https://github.com/jballo/pentagram",
  },
  {
    title: "AI Book Reader",
    description: "Let AI Book Reader, read your books for you",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlGpxZZIKrfb4VW5x78FhpSNPz9asRimtvlD1n",
    technologes: ["nextjs", "tailwind", "express", "uploadthing", "playai-tts"],
    website: "https://ai-book-reader-jballos-projects.vercel.app/",
    source: "https://github.com/jballo/AI-Book-Reader",
  },
  {
    title: "Agentic Recruiter",
    description: "Create outreach message sequences",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlaq3p3dwkeJVTOC9bPX4tFj17cfKqGzS85Hgh",
    technologes: ["nextjs", "tailwind", "postgresql", "flask", "clerk"],
    source: "https://github.com/jballo/AgenticRecruiter",
  },
  {
    title: "Brain Tumor Classification",
    description: "Classify and analyze brain scans",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlPaRuuOtSDpdueOkK94wAV0TrjEFW8XqhbYtQ",
    technologes: ["python", "streamlit", "tensorflow", "pandas", "opencv"],
    source: "https://github.com/jballo/BrainTumorClassification.git",
  },
  {
    title: "PantryGrove",
    description: "Manage pantry inventory with ease",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnldI3LLDLxmRPWeyrM9u3jw0TFsbGNUVd6JS4A",
    technologes: ["nextjs", "material-ui", "firestore", "openai"],
    website: "https://pantry-tracker-one-alpha.vercel.app/",
    source: "https://github.com/jballo/Pantry_Tracker",
  },
];

export default function Projects() {
  return (
    <section className="grid grid-cols-1 gap-x-8 gap-y-9 md:grid-cols-2 md:gap-y-10">
      {projects.map((project) => (
        <article key={project.title} className="flex min-w-0 flex-col">
          <Image
            src={project.imageUrl}
            alt={project.title}
            width={640}
            height={360}
            className="aspect-video w-full rounded-lg border border-border object-cover"
          />
          <h2 className="mt-3.5 text-[17px] leading-[1.3] font-semibold">
            {project.title}
          </h2>
          <p className="mt-1 text-sm leading-[1.45] text-(--soft)">
            {project.description}
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
            {project.technologes.join(" · ")}
          </p>
          <div className="mt-3 flex gap-5 text-sm font-medium">
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Website ↗
              </a>
            )}
            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Source ↗
              </a>
            )}
            {project.pullRequests?.map((pullRequest) => (
              <a
                key={pullRequest}
                href={pullRequest}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                PR #{pullRequest.match(/\/pull\/(\d+)/)?.[1]} ↗
              </a>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
