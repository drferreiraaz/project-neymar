import { cn } from "../../lib/cn";
import { BACKGROUND_ACCENTS } from "../../lib/accents";

export function MilestoneList({ items, accent = "volt", className }) {
  return (
    <ol
      className={cn(
        "relative ml-1 border-l border-bone/15 pl-6 md:pl-8",
        className,
      )}
    >
      {items.map((item, index) => (
        <li
          key={`${item.year}-${item.title}`}
          className="relative pb-8 last:pb-0"
          data-reveal
          data-delay={index * 0.05}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-[27px] top-2 h-1.5 w-1.5 rounded-full md:-left-[35px]",
              BACKGROUND_ACCENTS[accent],
            )}
          />
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-[10px] tracking-[0.18em] text-mist/75">
              {item.year}
            </span>
            <h3 className="font-display text-xl uppercase tracking-tight text-bone md:text-2xl">
              {item.title}
            </h3>
          </div>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-mist/80">
            {item.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
