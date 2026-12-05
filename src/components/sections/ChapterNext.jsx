import { useLayoutEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { gsap } from "../../lib/gsap";
import { useSectionReveal } from "../../hooks/useSectionReveal";
import { NEXT } from "../../data/site";
import { Figure } from "../ui/Figure";

export function ChapterNext({ reduced }) {
  const scopeRef = useRef(null);

  useSectionReveal(scopeRef, reduced, { parallax: false, zoom: false });

  useLayoutEffect(() => {
    if (reduced || !scopeRef.current) return undefined;
    const scope = scopeRef.current;

    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (min-height: 760px)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(
            "[data-next-bg]",
            { scale: 1.14 },
            { scale: 1, ease: "none" },
            0,
          )
          .fromTo(
            "[data-next-title]",
            { yPercent: 10 },
            { yPercent: -10, ease: "none" },
            0,
          )
          .fromTo(
            "[data-next-age]",
            { yPercent: 22 },
            { yPercent: -16, ease: "none" },
            0,
          );
      });

      return () => media.revert();
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="the-next-chapter"
      ref={scopeRef}
      className="relative min-h-[100svh] overflow-hidden bg-night"
      aria-labelledby="the-next-chapter-title"
    >
      <div data-next-bg className="absolute inset-0">
        <Figure
          image={NEXT.image}
          className="h-full"
          frameClassName="h-full"
          sizes="100vw"
          caption={false}
          credit={false}
        />
        <div className="absolute inset-0 bg-night/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-night/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/80 via-transparent to-night/30" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grain opacity-[0.06] mix-blend-soft-light"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-between px-5 py-24 md:px-10 md:py-28 lg:px-14 lg:pb-8 lg:pt-24">
        <div
          className="flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.24em] text-bone/60"
          data-reveal
        >
          <span>
            {NEXT.number} <span className="mx-2 text-bone/25">/</span>{" "}
            {NEXT.label}
          </span>
          <span>{NEXT.eyebrow}</span>
        </div>

        <div className="py-16 lg:py-10">
          <div className="mb-5 flex items-center gap-3" data-reveal>
            <span aria-hidden="true" className="h-px w-10 bg-volt" />
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-volt">
              A história continua
            </p>
          </div>

          <h2
            id="the-next-chapter-title"
            data-next-title
            className="font-display text-[clamp(3.2rem,11vw,11rem)] uppercase leading-[0.9] tracking-tightest text-bone"
          >
            {NEXT.lines.map((line) => (
              <span className="block" key={line}>
                {line}
                {" "}
              </span>
            ))}
          </h2>

          <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
            <p
              data-next-age
              aria-hidden="true"
              className="font-display text-[clamp(5rem,16vw,13rem)] leading-[0.7] tracking-tightest text-volt"
            >
              {NEXT.age}
            </p>

            <div className="max-w-lg" data-reveal data-delay="0.08">
              <p className="font-display text-2xl uppercase leading-[1.02] tracking-tight text-bone md:text-4xl">
                {NEXT.lead}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">
                {NEXT.body}
              </p>
              <a
                href="#inicio"
                className="group mt-8 inline-flex items-center gap-3 border border-bone/25 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-bone transition-colors duration-300 hover:border-volt hover:bg-volt hover:text-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-night"
              >
                {NEXT.cta}
                <ArrowUp
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t border-bone/15 pt-5 font-mono text-[8px] uppercase tracking-[0.2em] text-bone/65"
          data-reveal
        >
          <span>Santos FC · Seleção Brasileira · 2026</span>
          <span>
            Foto: {NEXT.image.credit} · {NEXT.image.license}
          </span>
        </div>
      </div>
    </section>
  );
}
