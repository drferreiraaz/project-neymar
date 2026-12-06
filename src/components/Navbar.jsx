import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV, SITE } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { cn } from "../lib/cn";

const NAV_IDS = NAV.map((item) => item.id);

const SHORT_LABELS = {
  "the-beginning": "Beginning",
  "the-world-stage": "World Stage",
  "the-superstar": "Superstar",
  "the-journey-continues": "Journey",
  "the-next-chapter": "Next Chapter",
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_IDS);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const skipFocusRestoreRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktopChange = (event) => {
      if (!event.matches) return;
      skipFocusRestoreRef.current = true;
      setOpen(false);
    };
    desktop.addEventListener("change", onDesktopChange);
    return () => desktop.removeEventListener("change", onDesktopChange);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.classList.contains("overflow-hidden");
    const backgroundElements = [
      document.querySelector("header"),
      document.getElementById("conteudo"),
      document.getElementById("creditos"),
    ].filter(Boolean);
    const previouslyInert = backgroundElements.map((element) =>
      element.hasAttribute("inert"),
    );

    document.body.classList.add("overflow-hidden");
    backgroundElements.forEach((element) =>
      element.setAttribute("inert", ""),
    );
    const focusTimer = window.setTimeout(
      () => closeButtonRef.current?.focus(),
      40,
    );

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      if (!previousOverflow) document.body.classList.remove("overflow-hidden");
      backgroundElements.forEach((element, index) => {
        if (!previouslyInert[index]) element.removeAttribute("inert");
      });
      if (skipFocusRestoreRef.current) {
        skipFocusRestoreRef.current = false;
      } else {
        menuButton?.focus();
      }
    };
  }, [open]);

  const close = () => setOpen(false);
  const closeForNavigation = () => {
    skipFocusRestoreRef.current = true;
    setOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-bone/10 bg-night/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:h-20 md:px-10 lg:px-14">
          <a
            href="#inicio"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-night"
            aria-label="Neymar — The Journey. Voltar ao início."
          >
            <span className="grid h-9 w-9 place-items-center bg-volt font-display text-lg leading-none text-night transition-transform duration-500 group-hover:-rotate-6">
              NJ
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-sm uppercase leading-none tracking-[0.08em] text-bone">
                {SITE.name}
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.3em] text-mist/70">
                {SITE.subtitle}
              </span>
            </span>
          </a>

          <nav aria-label="Capítulos" className="hidden items-center gap-1 lg:flex">
            {NAV.filter((item) => item.id !== "inicio").map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative flex items-baseline gap-2 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-night",
                    isActive
                      ? "text-bone"
                      : "text-mist/75 hover:text-bone",
                  )}
                >
                  <span
                    className={cn(
                      "text-[8px] transition-colors duration-300",
                      isActive ? "text-volt" : "text-mist/75",
                    )}
                  >
                    {item.short}
                  </span>
                  <span>{SHORT_LABELS[item.id] || item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-px bg-volt transition-transform duration-500",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-mist/70 md:inline">
              {SITE.year}
            </span>
            <a
              href="#the-next-chapter"
              className="hidden items-center gap-2 border border-bone/20 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:border-volt hover:bg-volt hover:text-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-night xl:inline-flex"
            >
              O próximo capítulo
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label="Abrir menu de navegação"
              className="grid h-10 w-10 place-items-center border border-bone/20 text-bone transition-colors duration-300 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-night lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        inert={!open}
        className={cn(
          "fixed inset-0 z-[70] flex flex-col bg-night transition-all duration-500 lg:hidden",
          open
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-bone/10 px-5 md:h-20 md:px-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist/75">
            Navegação
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Fechar menu de navegação"
            className="grid h-10 w-10 place-items-center border border-bone/20 text-bone transition-colors duration-300 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Capítulos"
          className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 md:px-10"
        >
          <div className="my-auto flex flex-col gap-1 py-6">
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeForNavigation}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-baseline gap-4 border-b border-bone/10 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                >
                  <span
                    className={cn(
                      "font-mono text-[10px] tracking-[0.2em]",
                      isActive ? "text-volt" : "text-mist/70",
                    )}
                  >
                    {item.short}
                  </span>
                  <span
                    className={cn(
                      "font-display text-4xl uppercase leading-none tracking-tight transition-colors duration-300 sm:text-5xl",
                      isActive
                        ? "text-volt"
                        : "text-bone group-hover:text-volt",
                    )}
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>

        <div className="flex items-center justify-between border-t border-bone/10 px-5 py-5 md:px-10">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist/70">
            {SITE.subtitle} · {SITE.year}
          </span>
          <a
            href="#the-next-chapter"
            onClick={closeForNavigation}
            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-volt"
          >
            Próximo capítulo
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
