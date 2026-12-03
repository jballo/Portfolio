import Image from "next/image";

interface Education {
    title: string,
    institution: string,
    institutionImageUrl: string,
    time?: string,
}


const educations: Education[] = [
    {
        title: "Bachelor of Science in Computer Science",
        institution: "University of California, Merced",
        time: "Aug 2019 - Dec 2023",
        institutionImageUrl: "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlaJJnn1bwkeJVTOC9bPX4tFj17cfKqGzS85Hg"
    },
    {
        title: "iOS Development Certificate",
        institution: "CodePath",
        institutionImageUrl: "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnla81MZDwkeJVTOC9bPX4tFj17cfKqGzS85Hgh"
    },
    {
        title: "Software Engineering Certificate",
        institution: "CodePath",
        institutionImageUrl: "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnla81MZDwkeJVTOC9bPX4tFj17cfKqGzS85Hgh"
    }
]

export default function EducationHistory() {
  return (
    <section id="education" className="flex flex-col gap-5">
      <h2 className="font-serif text-[28px] leading-[1.1] lg:text-3xl">
        Education
      </h2>
      {educations.map((education, index) => (
        <div key={index} className="flex items-start gap-3 lg:gap-3.5">
          <Image
            src={education.institutionImageUrl}
            alt={`${education.institution} Logo`}
            width={36}
            height={36}
            className="h-9 w-9 flex-none rounded-lg object-cover"
          />
          <div className="min-w-0">
            <h3 className="text-[14.5px] leading-[1.3] font-semibold">
              {education.title}
            </h3>
            <p className="mt-0.5 text-[13.5px] text-muted-foreground">
              {education.institution}
            </p>
            {education.time && (
              <p className="mt-0.5 text-[13px] text-muted-foreground">
                {education.time}
              </p>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
