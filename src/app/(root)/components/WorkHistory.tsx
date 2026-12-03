import Image from "next/image";

interface Experience {
  time: string;
  title: string;
  company: string;
  imageUrl: string;
  description: string[];
}

const experiences: Experience[] = [
  {
    time: "Sep 2024 - Feb 2025",
    company: "Headstarter AI",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlht2XTyHsIjKfVXpxP8LyzsCTdl2GgbSYRh9r",
    title: "Software Engineering Resident (AI Applications)",
    description: [
      "Shipped 5+ AI apps, using RAG, OpenAI, Pinecone, and Stripe, reaching 98% accuracy in internal testing",
      "Developed a support agent, using RAG, OpenAI, and Pinecone, boosting accuracy by 40% on a test set of 1,000+ queries",
      "Led a team of 4 engineers using MVC and agile, shipping 14 projects in 2-week sprints, each demoed to Headstarter’s founders",
    ],
  },
  {
    time: "Jul 2024 - Aug 2024",
    company: "The Build Fellowship",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlwuU692eiHCuZ8gemBEnq61USjYR9DW4lwPhs",
    title: "Build Student Consultant, Software Development",
    description: [
      "Created multiplayer movement for an experiential learning project, using Firebase and Redux, keeping 5 devices on one office map",
      "Built peer-to-peer video calls, using simple-peer and Socket.IO, halving call offers by having one side of each pair start the call",
    ],
  },
  {
    time: "Mar 2024 - Apr 2024",
    company: "Open Avenues Foundation (with Lob)",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlAre0uMacof4RtzrDZivg1dLkeU02nhawylSE",
    title: "Software Engineering Micro-Intern",
    description: [
      "Scoped user and event data to the signed-in account, using Auth0 user IDs, fixing a bug that let every account see every event",
      "Reworked the Users page data loading, using one account-scoped request, cutting API requests on page load from 3 to 1",
    ],
  },
  {
    time: "Jul 2023 - Dec 2023",
    company: "SWEEP",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlRUxw9BQWU7S1ANbaLGOvYK8t4rxizndTBemP",
    title: "Software Engineering Intern",
    description: [
      "Added PDF info extraction routes, using Flask, improving processing efficiency by 3% in test runs",
      "Integrated an OpenAI model provider, using gpt-3.5-turbo, cutting review errors 20% on a golden eval set of 100+ documents",
      "Implemented PDF data compression, using Flask, cutting file sizes 30% and transfer time 40% in benchmarks on 100+ documents",
    ],
  },
];

export default function WorkHistory() {
  return (
    <section id="experience" className="flex min-w-0 flex-col gap-6 lg:gap-7">
      <h2 className="font-serif text-[28px] leading-[1.1] lg:text-3xl">
        Experience
      </h2>
      {experiences.map((experience, index) => (
        <article key={index}>
          <div className="flex items-center gap-3 lg:gap-4">
            <Image
              src={experience.imageUrl}
              alt={`${experience.company} Logo`}
              width={40}
              height={40}
              priority={index === 0}
              className="h-10 w-10 flex-none rounded-[10px] border border-border object-cover"
            />
            <div className="min-w-0">
              <h3 className="text-[15.5px] leading-[1.3] font-semibold lg:text-base">
                {experience.title}
              </h3>
              <p className="mt-0.5 text-[13.5px] text-muted-foreground lg:text-sm">
                {experience.company} · {experience.time}
              </p>
            </div>
          </div>
          <ul className="mt-2.5 flex list-disc flex-col gap-1.5 pl-[17px] text-sm leading-normal text-(--soft) lg:mt-3">
            {experience.description.map((bullet, bulletIndex) => (
              <li key={bulletIndex}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
