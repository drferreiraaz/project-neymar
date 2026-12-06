import { useLayoutEffect, useMemo, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../lib/cn";
import { TEXT_ACCENTS } from "../../lib/accents";

function CountUp({ value, animate }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const match = useMemo(
    () => String(value).match(/^([^\d]*)(\d+)([^\d]*)$/),
    [value],
  );
  const shouldAnimate = Boolean(animate && match && !reduced);

  useLayoutEffect(() => {
    if (!shouldAnimate || !ref.current) return undefined;
    const element = ref.current;
    const prefix = match[1];
    const target = Number(match[2]);
    const suffix = match[3];
    const state = { value: 0 };

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top 92%",
      once: true,
      onEnter: () => {
        element.textContent = `${prefix}0${suffix}`;
        gsap.to(state, {
          value: target,
          duration: 1.7,
          ease: "power2.out",
          snap: { value: 1 },
          onUpdate: () => {
            element.textContent = `${prefix}${Math.round(
              state.value,
            )}${suffix}`;
          },
        });
      },
    });

    return () => {
      trigger.kill();
      gsap.killTweensOf(state);
      element.textContent = value;
    };
  }, [value, shouldAnimate, match, reduced]);

  if (!shouldAnimate) return <span>{value}</span>;

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}

export function StatGrid({
  stats,
  accent = "volt",
  columns = "grid-cols-2",
  className,
}) {
  return (
    <dl
      className={cn(
        "grid gap-px overflow-hidden border border-bone/10 bg-bone/10",
        columns,
        className,
      )}
    >
      {stats.map((stat, index) => (
        <div
          key={`${stat.label}-${stat.value}`}
          className="bg-night p-5 md:p-6"
          data-reveal
          data-delay={index * 0.06}
        >
          <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
            {stat.label}
          </dt>
          <dd>
            <span
              className={cn(
                "mt-4 block font-display text-[clamp(2.1rem,5vw,3.6rem)] leading-none tracking-tightest",
                TEXT_ACCENTS[accent],
              )}
            >
              <CountUp value={stat.value} animate={stat.animate} />
            </span>
            <span className="mt-3 block max-w-[22ch] text-[11px] leading-relaxed text-mist/75">
              {stat.note}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
