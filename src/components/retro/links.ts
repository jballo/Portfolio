export const RESUME_URL =
  "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlmjlYr99zBK9YlPhTQzfqtZyd2W1nAaipMFco";

export const RESUME_FILE_NAME = "ballo_latest.pdf";

export interface ContactLink {
  label: string;
  href: string;
  external: boolean;
}

export const contactLinks: ContactLink[] = [
  { label: "Email", href: "mailto:jballonasanchez@gmail.com", external: false },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jballo/", external: true },
  { label: "GitHub", href: "https://github.com/jballo", external: true },
  { label: "Medium", href: "https://medium.com/@jballo", external: true },
];

export const homeSections = [
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
];
