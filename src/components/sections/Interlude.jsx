import { useRef } from "react";
import { useSectionReveal } from "../../hooks/useSectionReveal";
import { INTERLUDE } from "../../data/site";
import { Figure } from "../ui/Figure";
import { StatGrid } from "../ui/StatGrid";
import { Statement } from "../ui/Statement";
import { Marquee } from "../ui/Marquee";

export function Interlude({ reduced }) {
  const scopeRef = useRef(null);
  useSectionReveal(scopeRef, reduced);

  return (
    <section
      id="brasil"
      ref={scopeRef}
      className="relative overflow-hidden border-y border-pitch/20 bg-forest py-24 md:py-32"
      aria-labelledby="brasil-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grain opacity-[0.05] mix-blend-soft-light"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3" data-reveal>
              <span className="h-3 w-1 bg-pitch" aria-hidden="true" />
              <span className="h-3 w-1 bg-volt" aria-hidden="true" />
              <span className="h-3 w-1 bg-azure" aria-hidden="true" />
              <p className="ml-1 font-mono text-[9px] uppercase tracking-[0.28em] text-mist/70">
                Interlúdio · {INTERLUDE.kicker}
              </p>
            </div>

            <h2
              id="brasil-title"
              className="mt-6 font-display text-[clamp(5rem,16vw,13rem)] uppercase leading-[0.78] tracking-tightest text-bone"
              data-reveal
            >
              {INTERLUDE.title}
              <span className="text-pitch">.</span>
            </h2>

            <p
              className="mt-7 max-w-xl text-lg leading-relaxed text-bone/90 md:text-xl"
              data-reveal
              data-delay="0.06"
            >
              {INTERLUDE.lead}
            </p>
            <p
              className="mt-5 max-w-xl text-sm leading-relaxed text-mist md:text-base"
              data-reveal
              data-delay="0.1"
            >
              {INTERLUDE.body}
            </p>

            <StatGrid
              stats={INTERLUDE.stats}
              accent="pitch"
              columns="grid-cols-1 sm:grid-cols-3"
              className="mt-10"
            />

            <Statement accent="pitch" className="mt-12">
              {INTERLUDE.statement}
            </Statement>
          </div>

          <div className="relative lg:col-span-6 lg:pl-8">
            <div data-reveal>
              <Figure
                image={INTERLUDE.images.primary}
                frameClassName="aspect-[4/5]"
                sizes="(min-width: 1024px) 42vw, 100vw"
                parallax
                zoom
                caption={false}
                credit={false}
              />
            </div>
            <div
              className="relative -mt-20 ml-auto w-2/3 border-4 border-forest md:-mt-28"
              data-reveal
              data-delay="0.12"
            >
              <Figure
                image={INTERLUDE.images.secondary}
                frameClassName="aspect-[4/3]"
                sizes="(min-width: 1024px) 28vw, 60vw"
                caption={false}
                credit={false}
              />
            </div>
            <div className="mt-4 space-y-1 text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-mist/75">
              <p>
                Principal: {INTERLUDE.images.primary.caption}{" "}
                {INTERLUDE.images.primary.credit} ·{" "}
                {INTERLUDE.images.primary.license}
              </p>
              <p>
                Detalhe: {INTERLUDE.images.secondary.caption}{" "}
                {INTERLUDE.images.secondary.credit} ·{" "}
                {INTERLUDE.images.secondary.license}
              </p>
            </div>
          </div>
        </div>

        <Marquee
          text={INTERLUDE.marquee}
          accent="text-pitch/80"
          className="mt-20 border-y border-pitch/20"
        />
      </div>
    </section>
  );
}
