import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useSectionReveal } from "../../hooks/useSectionReveal";
import { CHAPTERS, NEXT } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Figure } from "../ui/Figure";
import { StatGrid } from "../ui/StatGrid";
import { Statement } from "../ui/Statement";
import { NextLink } from "../ui/NextLink";
import { cn } from "../../lib/cn";
import { TEXT_ACCENTS } from "../../lib/accents";

export function ChapterJourney({ reduced }) {
  const chapter = CHAPTERS[3];
  const scopeRef = useRef(null);
  const lineRef = useRef(null);

  useSectionReveal(scopeRef, reduced);

  useLayoutEffect(() => {
    if (reduced || !lineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: lineRef.current.parentElement,
            start: "top 72%",
            end: "bottom 72%",
            scrub: 0.5,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id={chapter.id}
      ref={scopeRef}
      className="relative overflow-hidden bg-night py-24 md:py-32"
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-14">
        <SectionHeading
          number={chapter.number}
          kicker={chapter.kicker}
          period={chapter.period}
          years={chapter.years}
          lines={chapter.lines}
          lead={chapter.lead}
          accent={chapter.accent}
          titleId={`${chapter.id}-title`}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="space-y-6">
              {chapter.body.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-reveal
                  data-delay={index * 0.04}
                  className={
                    index === 0
                      ? "text-lg leading-relaxed text-bone/90 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.5rem] first-letter:leading-[0.78] first-letter:text-pitch md:text-xl"
                      : "text-sm leading-relaxed text-mist md:text-base"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <StatGrid stats={chapter.stats} accent={chapter.accent} />
          </div>
        </div>

        <div className="relative mt-20">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 hidden h-full w-px bg-bone/10 md:block"
          >
            <div ref={lineRef} className="h-full w-px origin-top bg-pitch" />
          </div>

          <div className="space-y-16 md:space-y-24 md:pl-12">
            {chapter.stops.map((stop, index) => (
              <article
                key={stop.club}
                className="grid gap-6 md:grid-cols-12 md:items-center"
                data-reveal
                data-delay={index * 0.04}
              >
                <div className="md:col-span-3">
                  <p className="font-display text-4xl leading-none text-bone/20 md:text-5xl">
                    {stop.year}
                  </p>
                  <p
                    className={cn(
                      "mt-3 font-mono text-[9px] uppercase tracking-[0.22em]",
                      TEXT_ACCENTS[stop.accent],
                    )}
                  >
                    {stop.club}
                  </p>
                  <h3 className="mt-4 font-display text-2xl uppercase leading-none tracking-tight text-bone md:text-3xl">
                    {stop.title}
                  </h3>
                </div>

                <div className="md:col-span-5">
                  <Figure
                    image={stop.image}
                    frameClassName="aspect-[4/3]"
                    sizes="(min-width: 768px) 38vw, 100vw"
                    parallax
                    zoom
                    caption={false}
                    credit={false}
                  />
                </div>

                <div className="md:col-span-4">
                  <p className="text-sm leading-relaxed text-mist/80">
                    {stop.text}
                  </p>
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-mist/70">
                    {stop.image.credit} · {stop.image.license}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <Statement accent={chapter.accent}>{chapter.statement}</Statement>

        <NextLink
          href="#the-next-chapter"
          number={NEXT.number}
          label={NEXT.label}
          accent="volt"
        />
      </div>
    </section>
  );
}
