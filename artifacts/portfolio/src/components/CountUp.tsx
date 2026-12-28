import { useEffect, useState } from "react";
import { useInView } from "@/hooks/use-in-view";

// Counts from 0 to a value such as "2,201", "161K", "0.85" or "97.7%",
// keeping its commas, decimals and suffix.
export function CountUp({ value }: { value: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const match = value.match(/^([\d,.]+)(.*)$/);
    if (!inView || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(match[1].replace(/,/g, ""));
    const decimals = match[1].split(".")[1]?.length ?? 0;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / 900, 0), 1);
      if (progress === 1) return setShown(value);
      const current = target * (1 - (1 - progress) ** 3);
      const text = current.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      setShown(text + match[2]);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
