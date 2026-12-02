"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

interface ScreenScrollerProps {
  className?: string;
  children: ReactNode;
}

export default function ScreenScroller({
  className,
  children,
}: ScreenScrollerProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    const forwardWheelToScreen = (event: WheelEvent) => {
      const scroller = scrollerRef.current;
      if (!scroller || event.ctrlKey) return;
      if (event.target instanceof Node && scroller.contains(event.target)) return;
      scroller.scrollBy({ top: event.deltaY });
    };

    window.addEventListener("wheel", forwardWheelToScreen, { passive: true });
    return () => window.removeEventListener("wheel", forwardWheelToScreen);
  }, []);

  return (
    <div
      ref={scrollerRef}
      id="screen"
      tabIndex={0}
      role="region"
      aria-label="Page content"
      className={className}
    >
      {children}
    </div>
  );
}
