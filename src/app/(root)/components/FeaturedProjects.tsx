import Image from "next/image";
import Link from "next/link";

interface FeaturedProject {
  name: string;
  blurb: string;
  imageUrl: string;
  imageAlt: string;
  website: string;
  source: string;
}

const featuredProjects: FeaturedProject[] = [
  {
    name: "Camino",
    blurb: "Turn GitHub issues into grounded implementation briefs",
    imageUrl: "https://img.youtube.com/vi/lJYV6SQDckY/maxresdefault.jpg",
    imageAlt: "Camino demo",
    website: "https://www.camino.zone/",
    source: "https://github.com/jballo/camino",
  },
  {
    name: "VALLM",
    blurb: "LLM Evaluation on real web content",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlGku9W2Krfb4VW5x78FhpSNPz9asRimtvlD1n",
    imageAlt: "VALLM Dash",
    website: "https://www.vallm.app/",
    source: "https://github.com/jballo/VALLM",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="flex flex-col gap-5 lg:gap-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-serif text-[28px] leading-[1.1] lg:text-3xl">
          Projects
        </h2>
        <Link href="/projects" className="text-sm underline underline-offset-4">
          All projects →
        </Link>
      </div>
      {featuredProjects.map((project) => (
        <article key={project.name}>
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            width={640}
            height={360}
            className="aspect-video w-full rounded-lg border border-border object-cover"
          />
          <h3 className="mt-3 font-semibold">{project.name}</h3>
          <p className="mt-1 text-sm leading-[1.45] text-(--soft) lg:text-[13.5px]">
            {project.blurb}
          </p>
          <div className="mt-2.5 flex gap-5 text-sm font-medium lg:text-[13.5px]">
            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Website ↗
            </a>
            <a
              href={project.source}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Source ↗
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
