import { useLayoutEffect } from "react";
import { gsap } from "../lib/gsap";

/**
 * Aplica revelações, parallax e zoom a elementos marcados com data-attributes
 * dentro de uma seção. O conteúdo não usa estado inicial oculto: as animações
 * partem de um deslocamento e retornam ao estado natural.
 */
export function useSectionReveal(scopeRef, reduced, options = {}) {
  const { parallax = true, zoom = true } = options;

  useLayoutEffect(() => {
    if (reduced || !scopeRef.current) return undefined;
    const scope = scopeRef.current;
    const media = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray("[data-reveal]", scope);
      reveals.forEach((element) => {
        gsap.from(element, {
          y: 34,
          autoAlpha: 0,
          duration: 1.05,
          ease: "power3.out",
          delay: Number(element.dataset.delay || 0),
          scrollTrigger: {
            trigger: element,
            start: "top 92%",
            once: true,
          },
        });
      });

      gsap.utils.toArray("[data-rule]", scope).forEach((element) => {
        gsap.from(element, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.3,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: element,
            start: "top 94%",
            once: true,
          },
        });
      });

      media.add("(min-width: 768px)", () => {
        if (parallax) {
          gsap.utils.toArray("[data-parallax]", scope).forEach((element) => {
            gsap.fromTo(
              element,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              },
            );
          });
        }

        if (zoom) {
          gsap.utils.toArray("[data-zoom]", scope).forEach((element) => {
            const image = element.querySelector("img");
            if (!image) return;
            gsap.fromTo(
              image,
              { scale: 1.12 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: element,
                  start: "top bottom",
                  end: "center center",
                  scrub: 0.6,
                },
              },
            );
          });
        }
      });
    }, scope);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, [reduced, scopeRef, parallax, zoom]);
}
