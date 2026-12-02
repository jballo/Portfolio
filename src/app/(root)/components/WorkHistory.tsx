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
    time: "Jul 2024 - Feb 2025",
    company: "Headstarter AI",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlht2XTyHsIjKfVXpxP8LyzsCTdl2GgbSYRh9r",
    title: "Software Engineering Resident",
    description: [
      "Crafted and deployed 5+ AI apps using RAG, OpenAI, Pinecone, and Stripe, achieving 98% accuracy with 450+ total users",
      "Developed a support agent with RAG, OpenAI, and Pinecone, handling 1,000+ queries weekly, boosting accuracy by 40%",
      "Led a team of 4 engineers using MVC patterns and agile, dedicating 60+ hours to complete 14 projects in 2-week sprints",
    ],
  },
  {
    time: "Jul 2024 - Sep 2024",
    company: "Pixeland Technologies Inc",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlzlyDfhMpquRNMztrJOhx8BUkwCIHsV64TZAj",
    title: "Software Engineering Fellow",
    description: [
      "Created a scalable virtual office platform with React, Redux, and Firebase, boosting engagement by 30% across 10 teams",
      "Engineered real-time sync with Firebase, improving interactions for 2,000+ users with 20% reduced latency",
      "Developed WebRTC server with Express, optimizing video calls, cutting setup time by 30%, and supporting 500+ calls daily",
    ],
  },
  {
    time: "Feb 2024 - Apr 2024",
    company: "Lob",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlw6BXAv0eiHCuZ8gemBEnq61USjYR9DW4lwPh",
    title: "Software Engineering Intern",
    description: [
      "Implemented authentication system with React and Auth0, reducing unauthorized access by 3% for 10,000+ users",
      "Optimized PostgreSQL and ExpressJS queries, reducing response time by 50% for 5,000+ active users",
      "Enhanced React components and ExpressJS code, improving page load times by 15% for 7,500+ users",
    ],
  },
  {
    time: "Jul 2023 - Dec 2023",
    company: "Sweep",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlRUxw9BQWU7S1ANbaLGOvYK8t4rxizndTBemP",
    title: "Software Engineering Intern",
    description: [
      "Built automated document processing application with Docker and Flask, boosting efficiency by 40% for 1,000+ PDFs daily",
      "Integrated gpt-3.5 turbo powered virtual assistant for data insights, reducing errors by 20% in 3,000+ reviews weekly",
      "Devised a text compression algorithm, cutting file sizes by 30% and increasing speed by 40% for 2,000+ transfers daily",
    ],
  },
  {
    time: "Jun 2023 - Aug 2023",
    company: "Open Avenues (Remix Labs)",
    imageUrl:
      "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlAre0uMacof4RtzrDZivg1dLkeU02nhawylSE",
    title: "Software Engineering Intern",
    description: [
      "Connected 5+ external APIs using the RemixBuilder no-code platform, unlocking access to over 10k data points weekly",
      "Automated data analysis tasks via RemixBuilder’s no-code interface, reducing manual report preparation time by 15%",
      "Implemented automated data validation rules with RemixBuilder’s tools, improving data accuracy by 30%",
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
