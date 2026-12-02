import Blogs from "./components/Blogs";

export default function Blog() {
  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      <h1 className="font-serif text-4xl leading-[1.05] lg:text-[44px]">
        My Blog Posts
      </h1>
      <Blogs />
    </div>
  );
}
