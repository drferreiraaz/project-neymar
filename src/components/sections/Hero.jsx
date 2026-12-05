import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { HERO } from "../../data/site";
import { Figure } from "../ui/Figure";
import { ScrollCue } from "../ui/ScrollCue";

function SplitChars({ text }) {
  return text.split("").map((char, index) => (
    <span
      key={`${char}-${index}`}
      className="inline-block overflow-hidden align-bottom"
    >
      <span data-split-char className="inline-block">
        {char}
      </span>
    </span>
  ));
}

export function Hero({ reduced }) {
  const scopeRef = useRef(null);

  useLayoutEffect(() => {
    if (reduced || !scopeRef.current) return undefined;
    const scope = scopeRef.current;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      timeline
        .from("[data-hero-top]", { y: -14, autoAlpha: 0, duration: 0.9 }, 0.15)
        .from(
          "[data-hero-kicker]",
          { y: 18, autoAlpha: 0, duration: 0.8 },
          0.3,
        )
        .from(
          "[data-split-char]",
          { yPercent: 120, duration: 1.2, stagger: 0.05 },
          0.4,
        )
        .from(
          "[data-hero-sub]",
          { y: 20, autoAlpha: 0, duration: 0.9 },
          0.85,
        )
        .from(
          "[data-hero-lead]",
          { y: 24, autoAlpha: 0, duration: 1 },
          0.95,
        )
        .from(
          "[data-hero-strip]",
          { y: 18, autoAlpha: 0, duration: 1 },
          1.1,
        )
        .fromTo(
          "[data-hero-image]",
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.5,
            ease: "power4.inOut",
          },
          0.2,
        )
        .from(
          "[data-hero-image-inner]",
          { scale: 1.18, duration: 1.8, ease: "power3.out" },
          0.2,
        );

      const media = gsap.matchMedia();
      media.add("(min-width: 768px)", () => {
        gsap.to("[data-hero-image-inner]", {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to("[data-hero-title]", {
          yPercent: -8,
          autoAlpha: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "45% top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
      return () => media.revert();
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="inicio"
      ref={scopeRef}
      className="relative min-h-[100svh] overflow-hidden bg-night text-bone"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0">
        <div
          data-hero-image
          className="absolute inset-y-0 right-0 h-full w-full lg:w-[58%]"
        >
          <div data-hero-image-inner className="h-full">
            <Figure
              image={HERO.image}
              className="h-full"
              frameClassName="h-full"
              sizes="(min-width: 1024px) 58vw, 100vw"
              priority
              caption={false}
              credit={false}
            />
          </div>
        </div>

        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/90 via-night/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/80 to-night/20 lg:via-night/55 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-night/60 lg:to-night/30" />
        <div className="absolute inset-0 bg-grain opacity-[0.055] mix-blend-soft-light" />
        <div className="absolute inset-6 hidden border border-bone/15 lg:block xl:inset-8" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col px-5 pb-0 pt-24 md:px-10 md:pt-28 lg:px-14">
        <div
          data-hero-top
          className="flex items-center justify-between gap-6 font-mono text-[9px] uppercase tracking-[0.22em] text-mist/75"
        >
          <span>
            Project Neymar <span className="mx-2 text-bone/25">/</span> 001
          </span>
          <span className="hidden sm:block">São Vicente → O mundo</span>
          <span className="sm:hidden">2026</span>
        </div>

        <div className="flex flex-1 flex-col justify-end pb-8 pt-16 md:pb-12">
          <div
            data-hero-kicker
            className="mb-5 flex items-center gap-3 md:mb-7"
          >
            <span aria-hidden="true" className="h-px w-10 bg-volt" />
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-volt">
              Prólogo · 2009 — 2026
            </p>
          </div>

          <h1
            id="hero-title"
            data-hero-title
            aria-label="Neymar Jr."
            className="font-display text-[clamp(4.4rem,20.5vw,19rem)] uppercase leading-[0.78] tracking-tightest text-bone [text-shadow:0_24px_80px_rgba(0,0,0,0.45)]"
          >
            <span aria-hidden="true" className="flex items-start">
              <SplitChars text={HERO.title} />
              {" "}
              <span
                data-split-char
                className="ml-2 mt-1 align-top font-mono text-[0.11em] font-medium tracking-[0.02em] text-volt md:ml-4 md:mt-3"
              >
                {HERO.titleAccent}
              </span>
            </span>
          </h1>

          <div className="mt-6 flex flex-col gap-8 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="max-w-md">
              <p
                data-hero-sub
                className="font-mono text-[10px] uppercase tracking-[0.42em] text-bone"
              >
                {HERO.subtitle}
              </p>
              <p
                data-hero-lead
                className="mt-4 text-sm leading-relaxed text-mist md:text-base"
              >
                {HERO.lead}
              </p>
            </div>
            <ScrollCue />
          </div>
        </div>

        <div
          data-hero-strip
          className="grid grid-cols-2 border-t border-bone/15 md:grid-cols-4"
        >
          {HERO.index.map((item, index) => (
            <div
              key={item.year}
              className="flex flex-col gap-1 border-b border-bone/10 py-4 md:flex-row md:items-baseline md:justify-between md:gap-3 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <span
                className={`font-display text-xl leading-none md:text-2xl ${
                  index === HERO.index.length - 1 ? "text-bone" : "text-volt"
                }`}
              >
                {item.year}
              </span>
              <span className="text-left font-mono text-[8px] uppercase tracking-[0.14em] text-mist/75 md:text-right">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p
        aria-hidden="true"
        className="absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[8px] uppercase tracking-[0.35em] text-bone/70 [text-shadow:0_1px_14px_rgba(0,0,0,0.85)] xl:block"
      >
        Sete capítulos · uma vida no futebol
      </p>
    </section>
  );
}
