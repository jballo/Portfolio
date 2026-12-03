"use client";

import type { ComponentType, SVGProps } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/atoms/tooltip";
import Convex from "@/icons/Convex";
import Docker from "@/icons/Docker";
import FastAPI from "@/icons/Fastapi";
import LangGraph from "@/icons/Langgraph";
import Nextjs from "@/icons/Nextjs";
import PostgreSQL from "@/icons/Postgresql";
import Python from "@/icons/Python";
import React from "@/icons/React";
import Stripe from "@/icons/Stripe";
import Supabase from "@/icons/Supabase";
import TailwindCSS from "@/icons/Tailwindcss";
import Typescript from "@/icons/Typescripticon";

interface Skill {
  name: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const skills: Skill[] = [
  { name: "Nextjs", Icon: Nextjs },
  { name: "Typescript", Icon: Typescript },
  { name: "Python", Icon: Python },
  { name: "React", Icon: React },
  { name: "TailwindCSS", Icon: TailwindCSS },
  { name: "FastAPI", Icon: FastAPI },
  { name: "Convex", Icon: Convex },
  { name: "Supabase", Icon: Supabase },
  { name: "PostgreSQL", Icon: PostgreSQL },
  { name: "Docker", Icon: Docker },
  { name: "LangGraph", Icon: LangGraph },
  { name: "Stripe", Icon: Stripe },
];

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills">
      <ul className="flex items-center justify-between md:justify-start md:gap-2">
        {skills.map(({ name, Icon }) => (
          <li key={name} className="flex">
            <Tooltip>
              <TooltipTrigger
                aria-label={name}
                className="flex h-[30px] items-center justify-center rounded-md opacity-65 transition-[opacity,transform] duration-150 hover:opacity-100 focus-visible:opacity-100 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.08] md:px-1"
              >
                <Icon
                  aria-hidden="true"
                  className="h-[18px] w-auto max-w-6 lg:h-5 lg:max-w-7"
                />
              </TooltipTrigger>
              <TooltipContent>{name}</TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </section>
  );
}
