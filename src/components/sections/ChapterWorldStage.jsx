import { useRef } from "react";
import { useSectionReveal } from "../../hooks/useSectionReveal";
import { CHAPTERS } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Figure } from "../ui/Figure";
import { StatGrid } from "../ui/StatGrid";
import { MilestoneList } from "../ui/MilestoneList";
import { Statement } from "../ui/Statement";
import { NextLink } from "../ui/NextLink";

export function ChapterWorldStage({ reduced }) {
  const chapter = CHAPTERS[1];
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

        <div className="mt-14" data-reveal>
          <Figure
            image={chapter.media.primary}
            frameClassName="h-[58vh] min-h-[380px] md:h-[74vh]"
            sizes="100vw"
            parallax
            zoom
            caption={false}
            credit={false}
            overlay={
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-night/30" />
                <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-8">
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-bone/70">
                    <span>Camp Nou · Barcelona</span>
                    <span>2015</span>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <p className="font-display text-[clamp(4.5rem,14vw,12rem)] uppercase leading-none text-bone">
                      MSN
                    </p>
                    <p className="hidden max-w-[16ch] pb-2 text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-bone/70 sm:block">
                      Messi · Suárez · Neymar
                    </p>
                  </div>
                </div>
              </>
            }
          />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="space-y-6">
              {chapter.body.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-reveal
                  data-delay={index * 0.04}
                  className={
                    index === 0
                      ? "text-lg leading-relaxed text-bone/90 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.5rem] first-letter:leading-[0.78] first-letter:text-azure md:text-xl"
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
            <div className="space-y-6">
              <div data-reveal>
                <Figure
                  image={chapter.media.secondary}
                  frameClassName="aspect-[4/5]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  parallax
                  zoom
                />
              </div>
              <div data-reveal data-delay="0.08">
                <Figure
                  image={chapter.media.detail}
                  frameClassName="aspect-[16/10]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  caption={false}
                />
              </div>
              <div data-reveal data-delay="0.12">
                <Figure
                  image={chapter.media.memory}
                  frameClassName="aspect-square"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 border-y border-bone/15">
          <div className="grid gap-px bg-bone/10 md:grid-cols-3">
            {chapter.msn.map((player, index) => (
              <article
                key={player.name}
                className="bg-night p-6 md:p-8"
                data-reveal
                data-delay={index * 0.07}
              >
                <span className="font-mono text-[9px] tracking-[0.2em] text-azure">
                  0{index + 1}
                </span>
                <p className="mt-7 font-display text-4xl uppercase leading-none tracking-tight text-bone md:text-6xl">
                  {player.name}
                </p>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-azure">
                  {player.role}
                </p>
                <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-mist/80">
                  {player.note}
                </p>
              </article>
            ))}
          </div>
        </div>

        <NextLink
          href="#the-superstar"
          number="03"
          label="The Superstar"
          accent="volt"
        />
      </div>
    </section>
  );
}
