import Image from "next/image";
import { homeSections } from "@/components/retro/links";
import Skills from "./Skills";

export default function Hero() {
  return (
    <section
      id="top"
      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3.5 lg:grid-cols-[minmax(0,1fr)_248px] lg:gap-x-16"
    >
      <h1 className="font-serif text-4xl leading-[1.02] tracking-[-0.01em] lg:text-[52px]">
        Jonathan Ballona Sanchez
      </h1>
      <Image
        src="https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnld6MB7bxmRPWeyrM9u3jw0TFsbGNUVd6JS4Al"
        alt="Hero Picture of Jonathan Ballona Sanchez"
        width={296}
        height={336}
        priority
        className="col-start-2 row-start-1 h-[88px] w-[76px] rounded-[10px] object-cover object-[50%_20%] lg:row-span-4 lg:h-[168px] lg:w-[148px] lg:rounded-xl"
      />
      <p className="col-span-2 mt-2.5 text-[14.5px] text-muted-foreground lg:col-span-1 lg:text-base">
        Software Engineer from Bay Area, CA
      </p>
      <p className="col-span-2 mt-3.5 max-w-[30em] text-[16.5px] leading-[1.45] text-pretty lg:col-span-1 lg:mt-4 lg:text-lg">
        I build fast, break fast, fix fast, ship fast. Cracked engineer who
        lives to learn.
      </p>
      <div className="col-span-2 mt-3.5 lg:col-span-1">
        <Skills />
      </div>
      <ul className="col-span-2 mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border pt-3 text-[13.5px] text-muted-foreground md:hidden">
        {homeSections.map((section) => (
          <li key={section.href}>
            <a href={section.href}>{section.label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
