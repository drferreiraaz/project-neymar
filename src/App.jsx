import { useEffect } from "react";
import { ScrollTrigger } from "./lib/gsap";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { Navbar } from "./components/Navbar";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./components/sections/Hero";
import { ChapterBeginning } from "./components/sections/ChapterBeginning";
import { ChapterWorldStage } from "./components/sections/ChapterWorldStage";
import { Interlude } from "./components/sections/Interlude";
import { ChapterSuperstar } from "./components/sections/ChapterSuperstar";
import { ChapterJourney } from "./components/sections/ChapterJourney";
import { ChapterNext } from "./components/sections/ChapterNext";
import { Footer } from "./components/Footer";

function App() {
  const reduced = useReducedMotion();

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 350);

    window.addEventListener("load", refresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div className="min-h-screen bg-night font-sans text-bone antialiased selection:bg-volt selection:text-night">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-volt focus:px-5 focus:py-3 focus:font-mono focus:text-[10px] focus:uppercase focus:tracking-[0.2em] focus:text-night"
      >
        Pular para o conteúdo
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero reduced={reduced} />
        <ChapterBeginning reduced={reduced} />
        <ChapterWorldStage reduced={reduced} />
        <Interlude reduced={reduced} />
        <ChapterSuperstar reduced={reduced} />
        <ChapterJourney reduced={reduced} />
        <ChapterNext reduced={reduced} />
      </main>

      <Footer />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] bg-grain opacity-[0.025] mix-blend-soft-light"
      />
    </div>
  );
}

export default App;
