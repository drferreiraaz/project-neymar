import { cn } from "../../lib/cn";
import { TEXT_ACCENTS } from "../../lib/accents";

export function Statement({ children, accent = "volt", className }) {
  return (
    <div
      className={cn("mt-14 border-t border-bone/15 pt-6", className)}
      data-reveal
    >
      <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist/70">
        Nota editorial
      </span>
      <p
        className={cn(
          "mt-4 max-w-3xl font-display text-[clamp(1.9rem,4.2vw,3.6rem)] uppercase leading-[1.02] tracking-tight",
          TEXT_ACCENTS[accent],
        )}
      >
        {children}
      </p>
    </div>
  );
}
