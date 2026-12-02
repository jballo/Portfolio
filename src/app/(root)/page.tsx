import EducationHistory from "./components/EducationHistory";
import FeaturedProjects from "./components/FeaturedProjects";
import Hero from "./components/Hero";
import RecentBlogs from "./components/RecentBlogs";
import WorkHistory from "./components/WorkHistory";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 lg:gap-10">
      <Hero />
      <div className="grid grid-cols-1 gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_248px]">
        <WorkHistory />
        <div className="flex min-w-0 flex-col gap-8 lg:gap-10">
          <EducationHistory />
          <FeaturedProjects />
        </div>
      </div>
      <RecentBlogs />
    </div>
  );
}
