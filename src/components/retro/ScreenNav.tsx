"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeSections } from "./links";

const pages = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

export default function ScreenNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Site"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[15px] font-medium"
    >
      <ul className="flex gap-5 md:gap-6">
        {pages.map((page) => {
          const isCurrent = pathname === page.href;
          return (
            <li key={page.href}>
              <Link
                href={page.href}
                aria-current={isCurrent ? "page" : undefined}
                className={
                  isCurrent
                    ? "underline underline-offset-4"
                    : "underline-offset-4 hover:underline"
                }
              >
                {page.label}
              </Link>
            </li>
          );
        })}
      </ul>
      {pathname === "/" && (
        <ul className="hidden gap-6 text-sm text-muted-foreground md:flex">
          {homeSections.map((section) => (
            <li key={section.href}>
              <a href={section.href} className="hover:text-foreground">
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
