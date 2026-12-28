import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";

// Fades a section in once, as it scrolls into view. See ".reveal" in index.css.
export function Reveal({ children }: { children: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={inView ? "reveal reveal-visible" : "reveal"}>
      {children}
    </div>
  );
}
