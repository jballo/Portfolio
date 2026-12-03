import Projects from "./components/Projects";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-7">
      <h1 className="font-serif text-4xl leading-[1.05] lg:text-[44px]">
        My Projects
      </h1>
      <Projects />
    </div>
  );
}
