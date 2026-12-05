import { useRef } from "react";
import { useSectionReveal } from "../../hooks/useSectionReveal";
import { CHAPTERS } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Figure } from "../ui/Figure";
import { StatGrid } from "../ui/StatGrid";
import { MilestoneList } from "../ui/MilestoneList";
import { Statement } from "../ui/Statement";
import { NextLink } from "../ui/NextLink";

export function ChapterBeginning({ reduced }) {
  const chapter = CHAPTERS[0];
  const scopeRef = useRef(null);
  useSectionReveal(scopeRef, reduced);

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

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div>
              <div data-reveal>
                <Figure
                  image={chapter.media.primary}
                  frameClassName="aspect-[4/5]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  parallax
                  zoom
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div data-reveal data-delay="0.08">
                  <Figure
                    image={chapter.media.secondary}
                    frameClassName="aspect-[3/4]"
                    sizes="(min-width: 1024px) 19vw, 45vw"
                    caption={false}
                    credit={false}
                  />
                </div>
                <div data-reveal data-delay="0.16">
                  <Figure
                    image={chapter.media.tertiary}
                    frameClassName="aspect-[3/4]"
                    sizes="(min-width: 1024px) 19vw, 45vw"
                    caption={false}
                    credit={false}
                  />
                </div>
              </div>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-mist/70">
                Arquivo visual · Montevidéu, 2011
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <div className="space-y-6">
              {chapter.body.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-reveal
                  data-delay={index * 0.04}
                  className={
                    index === 0
                      ? "text-lg leading-relaxed text-bone/90 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.5rem] first-letter:leading-[0.78] first-letter:text-volt md:text-xl"
                      : "text-sm leading-relaxed text-mist md:text-base"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <StatGrid
              stats={chapter.stats}
              accent={chapter.accent}
              className="mt-10"
            />

            <MilestoneList
              items={chapter.milestones}
              accent={chapter.accent}
              className="mt-12"
            />

            <Statement accent={chapter.accent}>
              {chapter.statement}
            </Statement>
          </div>
        </div>

        <NextLink
          href="#the-world-stage"
          number="02"
          label="The World Stage"
          accent="azure"
        />
      </div>
    </section>
  );
}
