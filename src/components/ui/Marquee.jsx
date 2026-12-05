import { cn } from "../../lib/cn";

export function Marquee({ text, className, accent = "text-bone/80" }) {
  const repeated = `${text}${text}${text}`;

  return (
    <div className={cn("relative overflow-hidden py-4", className)}>
      <p className="sr-only">{text}</p>
      <div
        aria-hidden="true"
        className="flex w-max animate-marquee motion-reduce:animate-none"
      >
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className={cn(
              "whitespace-nowrap pr-8 font-display text-2xl uppercase tracking-[0.04em] md:text-4xl",
              accent,
            )}
          >
            {repeated}
          </span>
        ))}
      </div>
    </div>
  );
}
