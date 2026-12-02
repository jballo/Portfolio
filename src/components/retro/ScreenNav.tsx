"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
      className="text-[15px] font-medium"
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
    </nav>
  );
}
