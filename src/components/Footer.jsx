import { ArrowUp, ArrowUpRight, ChevronDown } from "lucide-react";
import { NAV, PHOTO_CREDITS, SITE } from "../data/site";

export function Footer() {
  return (
    <footer
      id="creditos"
      className="relative overflow-hidden border-t border-bone/10 bg-coal"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grain opacity-[0.04] mix-blend-soft-light"
      />
      <div className="relative mx-auto max-w-[1500px] px-5 py-16 md:px-10 md:py-24 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-volt">
              Fim do prólogo · A história continua
            </p>
            <p className="mt-6 font-display text-[clamp(4.5rem,13vw,12rem)] uppercase leading-[0.78] tracking-tightest text-bone">
              NEYMAR<span className="text-volt">.</span>
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-mist/80">
              Uma experiência editorial independente sobre uma das trajetórias
              mais fotografadas do futebol. Sete capítulos, cinco camisas e uma
              história que ainda está sendo escrita.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center bg-volt font-display text-xl text-night">
                NJ
              </span>
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.28em] text-mist/70">
                  Assinatura visual
                </p>
                <p className="mt-1 font-display text-lg uppercase tracking-tight text-bone">
                  Project Neymar / {SITE.year}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-8">
              <nav aria-label="Navegação do rodapé">
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist/70">
                  Capítulos
                </p>
                <ul className="mt-5 space-y-2.5">
                  {NAV.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group inline-flex items-baseline gap-2 text-sm text-mist transition-colors duration-300 hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                      >
                        <span className="font-mono text-[8px] text-mist/65 group-hover:text-volt/70">
                          {item.short}
                        </span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-mist/70">
                  Projeto
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-mist">
                  <li>
                    <a
                      href="#the-beginning"
                      className="transition-colors duration-300 hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                    >
                      Reler a história
                    </a>
                  </li>
                  <li>
                    <a
                      href="/image-sources.md"
                      className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                    >
                      Fontes das imagens
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <span className="text-mist/70">React · Vite · Tailwind</span>
                  </li>
                  <li>
                    <span className="text-mist/70">GSAP · ScrollTrigger</span>
                  </li>
                </ul>
              </div>
            </div>

            <details className="group mt-10 border-t border-bone/15 pt-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.22em] text-mist transition-colors duration-300 hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt [&::-webkit-details-marker]:hidden">
                Créditos das fotografias
                <ChevronDown
                  className="h-3.5 w-3.5 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {PHOTO_CREDITS.map((credit) => (
                  <li key={`${credit.name}-${credit.works}`}>
                    <a
                      href={credit.source}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="block border border-bone/10 p-3 transition-colors duration-300 hover:border-volt/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                    >
                      <span className="block text-xs text-bone">
                        {credit.name}
                      </span>
                      <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.16em] text-mist/70">
                        {credit.license} · {credit.works}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[10px] leading-relaxed text-mist/70">
                Fotografias obtidas no Wikimedia Commons, redimensionadas e
                convertidas para WebP. Consulte a{" "}
                <a
                  href="/image-sources.md"
                  className="underline decoration-bone/30 underline-offset-2 transition-colors hover:text-volt"
                >
                  documentação completa de fontes
                </a>{" "}
                para autoria, licenças e links originais.
              </p>
            </details>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-bone/10 pt-6 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl text-[10px] leading-relaxed text-mist/70">
            Projeto editorial independente, sem fins comerciais e sem vínculo
            oficial com Neymar Jr., Santos FC, FC Barcelona, Paris
            Saint-Germain, Al-Hilal ou CBF. As fotografias pertencem aos seus
            autores e são utilizadas sob as licenças indicadas. Dados
            biográficos e esportivos conferidos em fontes públicas.
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-mist/65">
              © {SITE.year} {SITE.edition}
            </span>
            <a
              href="#inicio"
              className="group inline-flex items-center gap-2 border border-bone/20 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:border-volt hover:bg-volt hover:text-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-coal"
            >
              Topo
              <ArrowUp
                className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
