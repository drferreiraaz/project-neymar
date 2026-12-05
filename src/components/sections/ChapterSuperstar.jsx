import { useRef } from "react";
import { useSectionReveal } from "../../hooks/useSectionReveal";
import { CHAPTERS } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Figure } from "../ui/Figure";
import { StatGrid } from "../ui/StatGrid";
import { MilestoneList } from "../ui/MilestoneList";
import { Statement } from "../ui/Statement";
import { NextLink } from "../ui/NextLink";

export function ChapterSuperstar({ reduced }) {
  const chapter = CHAPTERS[2];
  const scopeRef = useRef(null);
  useSectionReveal(scopeRef, reduced);

  return (
    <section
      id={chapter.id}
      ref={scopeRef}
      className="relative overflow-hidden bg-coal py-24 md:py-32"
      aria-labelledby={`${chapter.id}-title`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grain opacity-[0.04] mix-blend-soft-light"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 lg:px-14">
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
          <div className="lg:col-span-7">
            <div
              className="flex items-end gap-4 border-b border-bone/10 pb-6 md:gap-8"
              data-reveal
            >
              <p
                aria-hidden="true"
                className="font-display text-[clamp(5rem,15vw,13rem)] leading-[0.72] text-transparent [-webkit-text-stroke:1px_rgba(244,241,232,0.22)]"
              >
                222
              </p>
              <div className="pb-1 md:pb-2">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-volt">
                  Milhões de euros
                </p>
                <p className="mt-2 max-w-[24ch] text-sm leading-relaxed text-mist/80">
                  A transferência que redefiniu o mercado e colocou Neymar no
                  centro de um novo projeto.
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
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

          <div className="lg:col-span-5">
            <div className="space-y-5">
              <div data-reveal>
                <Figure
                  image={chapter.media.primary}
                  frameClassName="aspect-[3/4]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  parallax
                  zoom
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div data-reveal data-delay="0.08">
                  <Figure
                    image={chapter.media.secondary}
                    frameClassName="aspect-[4/5]"
                    sizes="(min-width: 1024px) 19vw, 45vw"
                    caption={false}
                    credit={false}
                  />
                </div>
                <div data-reveal data-delay="0.14">
                  <Figure
                    image={chapter.media.detail}
                    frameClassName="aspect-[4/5]"
                    sizes="(min-width: 1024px) 19vw, 45vw"
                    caption={false}
                    credit={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20" data-reveal>
          <Figure
            image={chapter.media.wide}
            frameClassName="h-[52vh] min-h-[320px] md:h-[66vh]"
            sizes="100vw"
            parallax
            zoom
            caption={false}
            credit={false}
            overlay={
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-night/90 via-night/10 to-night/20 p-5 md:p-8">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-bone/70">
                  <span>Paris Saint-Germain</span>
                  <span>2022</span>
                </div>
                <div className="flex items-end justify-between gap-6">
                  <p className="font-display text-3xl uppercase leading-none text-bone md:text-5xl">
                    Paris, sempre Paris.
                  </p>
                  <p className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-bone/60 sm:block">
                    Messi · Neymar · Mbappé
                  </p>
                </div>
              </div>
            }
          />
        </div>

        <NextLink
          href="#the-journey-continues"
          number="04"
          label="The Journey Continues"
          accent="pitch"
        />
      </div>
    </section>
  );
}
