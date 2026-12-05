import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

export function ScrollProgress() {
  const barRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(barRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-bone/10"
    >
      <div ref={barRef} className="h-full origin-left scale-x-0 bg-volt" />
    </div>
  );
}
