export const RESUME_URL =
  "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnlRTMaL7QWU7S1ANbaLGOvYK8t4rxizndTBemP";

export const RESUME_FILE_NAME = "Jonathan_Ballona_Sanchez_Resume.pdf";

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
