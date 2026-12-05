export function ScrollCue({ href = "#the-beginning" }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-4 self-start text-bone/70 transition-colors duration-300 hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-night"
      aria-label="Rolar para o primeiro capítulo"
    >
      <span className="relative h-14 w-px overflow-hidden bg-bone/20">
        <span className="absolute inset-0 animate-scrollcue bg-volt motion-reduce:animate-none" />
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.3em]">
        Scroll
      </span>
    </a>
  );
}
