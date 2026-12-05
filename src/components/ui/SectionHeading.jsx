import { cn } from "../../lib/cn";
import { LINE_ACCENTS, TEXT_ACCENTS } from "../../lib/accents";

export function SectionHeading({
  number,
  kicker,
  period,
  years,
  lines,
  lead,
  accent = "volt",
  className,
  titleId,
}) {
  return (
    <header className={cn("relative", className)}>
      <div
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-bone/15 pb-5"
        data-rule
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "font-mono text-[10px] font-medium tracking-[0.2em]",
              TEXT_ACCENTS[accent],
            )}
          >
            {number}
          </span>
          <span className={cn("h-px w-8", LINE_ACCENTS[accent])} />
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mist">
            {kicker}
          </p>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist/70">
          {period}
          <span className="mx-2 text-bone/25">/</span>
          {years}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2
          id={titleId}
          className="font-display text-[clamp(3.4rem,9.5vw,9rem)] uppercase leading-[0.9] tracking-tightest text-bone lg:col-span-7"
        >
          {lines.map((line, index) => (
            <span
              className="block"
              data-reveal
              data-delay={index * 0.08}
              key={line}
            >
              {line}
              {" "}
            </span>
          ))}
        </h2>
        <p
          className="max-w-lg text-base leading-relaxed text-mist md:text-lg lg:col-span-5"
          data-reveal
          data-delay="0.12"
        >
          {lead}
        </p>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 hidden select-none font-display text-[16rem] leading-none text-bone/[0.035] xl:block"
      >
        {number}
      </span>
    </header>
  );
}
