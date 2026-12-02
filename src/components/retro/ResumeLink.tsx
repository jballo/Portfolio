"use client";

import type { MouseEvent, ReactNode } from "react";
import { RESUME_FILE_NAME, RESUME_URL } from "./links";

interface ResumeLinkProps {
  className?: string;
  children: ReactNode;
}

export default function ResumeLink({ className, children }: ResumeLinkProps) {
  const downloadResume = async (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    try {
      const response = await fetch(RESUME_URL);
      const blob = await response.blob();
      const objectUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = RESUME_FILE_NAME;
      link.click();
      window.URL.revokeObjectURL(objectUrl);
    } catch {
      window.open(RESUME_URL, "_blank", "noopener");
    }
  };

  return (
    <a href={RESUME_URL} onClick={downloadResume} className={className}>
      {children}
    </a>
  );
}
