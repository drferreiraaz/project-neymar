import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/cn";
import { HOVER_TEXT_ACCENTS } from "../../lib/accents";

export function NextLink({ href, number, label, accent = "volt" }) {
  return (
    <a
      href={href}
      className="group mt-16 flex items-end justify-between gap-6 border-t border-bone/15 pt-6 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-night"
    >
      <span>
        <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-mist/75">
          Próximo capítulo
        </span>
        <span
          className={cn(
            "mt-2 block font-display text-2xl uppercase tracking-tight text-bone transition-colors duration-300 md:text-4xl",
            HOVER_TEXT_ACCENTS[accent],
          )}
        >
          {label}
        </span>
      </span>
      <span className="flex items-center gap-3 pb-1">
        <span className="font-mono text-[10px] tracking-[0.2em] text-mist/70">
          {number}
        </span>
        <span className="grid h-11 w-11 place-items-center border border-bone/20 text-bone transition-all duration-300 group-hover:border-volt group-hover:bg-volt group-hover:text-night">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}
