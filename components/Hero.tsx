import React from "react";
import { ChevronRight, Scale, ArrowDown } from "lucide-react";
import { TAGLINES } from "../constants";

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export const Hero: React.FC = () => {
  const heroRef = React.useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });
  const [isTouch, setIsTouch] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const set = () => setIsTouch(mq.matches);
    set();
    mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, []);

  const onMouseMove = (e: React.MouseEvent) => {
    if (isTouch) return;
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height; // 0..1
    // Subtle tilt; keep small so it feels premium
    const ry = (px - 0.5) * 6; // left/right
    const rx = (0.5 - py) * 6; // up/down
    setTilt({ rx, ry });
  };

  const onMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  const taglineHead = TAGLINES?.[0]?.split(":")?.[0] ?? "Trusted Legal Counsel";
  const taglineAccent = TAGLINES?.[0]?.split(":")?.[1] ?? "For Complex Matters";

  return (
    <section
      ref={heroRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative overflow-hidden bg-navy-950"
      // svh prevents jumpy mobile address bar issues
      style={{ minHeight: "max(700px, 100svh)" }}
      aria-label="Hero"
    >
      {/* ===== Background ===== */}
      <div className="absolute inset-0 z-0">
        {/* Background image */}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/95" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/45 via-transparent to-navy-950" />

        {/* Animated subtle orbs (interactive feel) */}
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl animate-float-slow motion-reduce:animate-none" />
        <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-white/5 blur-3xl animate-float-slower motion-reduce:animate-none" />

        {/* Fine grain texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
          }}
        />
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-70" />

      {/* ===== Content ===== */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="flex min-h-[max(700px,100svh)] items-center justify-center pt-[120px] pb-28 sm:pb-32">
          {/* Glass card that tilts on desktop */}
          <div
            className={cn(
              "w-full max-w-4xl text-center",
              "rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md",
              "px-5 py-10 sm:px-10 sm:py-14 lg:px-14",
              "shadow-[0_20px_80px_-35px_rgba(0,0,0,0.8)]",
              "transition-transform duration-200 motion-reduce:transition-none"
            )}
            style={{
              transform: isTouch
                ? "none"
                : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="animate-fade-in-up motion-reduce:animate-none flex flex-col items-center">
              {/* Icon badge */}
              <div className="mb-7 sm:mb-8">
                <div className="group relative inline-flex items-center justify-center rounded-full border border-gold-500/30 bg-navy-900/40 p-4">
                  <span className="absolute inset-0 rounded-full ring-1 ring-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Scale className="h-8 w-8 text-gold-500" strokeWidth={1} />
                </div>
              </div>

              {/* Small label */}
              <span className="inline-block py-1 px-4 mb-6 border-y border-gold-500/30 text-gold-400 text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase">
  Advocates &amp; Solicitors
</span>

              {/* Headline - responsive sizing for mobile/tablet/desktop */}
              <h1 className="font-serif font-medium text-white leading-[1.05] tracking-tight">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                  {taglineHead}
                </span>
                <span className="block mt-3 sm:mt-4 text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 italic font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                  {taglineAccent}
                </span>
              </h1>

              {/* Subcopy */}
              <p className="mx-auto mt-7 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-gray-200/90 font-light leading-relaxed">
                {TAGLINES?.[1] ?? "Strategic counsel, built on clarity and credibility."}
                <span className="hidden md:inline">{"  "}•{"  "}</span>
                <br className="md:hidden" />
                <span className="text-gray-300/80">
                  Trusted counsel for Supreme Court litigation and corporate strategy.
                </span>
              </p>

              {/* CTAs - better tap targets + micro interactions */}
              <div className="mt-10 sm:mt-12 flex w-full flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                <a
                  href="#contact"
                  className={cn(
                    "group relative inline-flex items-center justify-center",
                    "px-7 py-4 sm:px-8 rounded-md",
                    "bg-gold-600 text-navy-950 text-sm font-bold uppercase tracking-widest",
                    "transition-all duration-200",
                    "hover:bg-gold-500 hover:-translate-y-0.5 active:translate-y-0",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                  )}
                >
                  {/* soft ripple */}
                  <span className="absolute inset-0 overflow-hidden rounded-md">
                    <span className="absolute -left-10 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full bg-white/20 blur-xl opacity-0 group-hover:opacity-100 group-hover:translate-x-[28rem] transition-all duration-700" />
                  </span>

                  <span className="relative flex items-center">
                    Schedule Consultation
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>

                <a
                  href="#practice-areas"
                  className={cn(
                    "inline-flex items-center justify-center",
                    "px-7 py-4 sm:px-8 rounded-md",
                    "border border-white/20 text-white text-sm font-bold uppercase tracking-widest",
                    "bg-transparent hover:bg-white/5 hover:border-gold-500/50 hover:text-gold-200",
                    "transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
                  )}
                >
                  Our Expertise
                </a>
              </div>

              {/* Scroll hint (interactive, mobile-friendly) */}
              <a
                href="#practice-areas"
                className="mt-10 sm:mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gray-300/70 hover:text-gold-200 transition-colors"
              >
                <span className="relative">
                  Scroll
                  <span className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold-500/60 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
                </span>
                <ArrowDown className="h-4 w-4 animate-bounce-subtle motion-reduce:animate-none" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Bottom Stats Strip (responsive) ===== */}
      <div className="absolute bottom-0 w-full border-t border-white/10 bg-black/35 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-5 sm:py-7">
          {/* Mobile: horizontal snap; md+: grid */}
          <div className="md:hidden">
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
              {[
                {
                  title: "Pan-India Presence",
                  sub: "New Delhi • Noida • Nationwide",
                },
                {
                  title: "Supreme Court Expertise",
                  sub: "SLPs • PILs • Constitutional Matters",
                },
                {
                  title: "Corporate Advisory",
                  sub: "NCLT • Mergers • Arbitration",
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className="min-w-[80%] snap-center rounded-xl border border-white/10 bg-white/5 px-5 py-4"
                >
                  <p className="text-gold-300 font-bold uppercase tracking-widest text-[11px] mb-1">
                    {s.title}
                  </p>
                  <p className="text-gray-300/70 text-xs font-serif italic">
                    {s.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:grid grid-cols-3 gap-8 text-center divide-x divide-white/10">
            <div className="group cursor-default">
              <p className="text-gold-300 font-bold uppercase tracking-widest text-xs mb-2 group-hover:text-white transition-colors">
                Pan-India Presence
              </p>
              <p className="text-gray-300/60 text-xs font-serif italic">
                New Delhi • Noida • Nationwide
              </p>
            </div>
            <div className="group cursor-default">
              <p className="text-gold-300 font-bold uppercase tracking-widest text-xs mb-2 group-hover:text-white transition-colors">
                Supreme Court Expertise
              </p>
              <p className="text-gray-300/60 text-xs font-serif italic">
                SLPs • PILs • Constitutional Matters
              </p>
            </div>
            <div className="group cursor-default">
              <p className="text-gold-300 font-bold uppercase tracking-widest text-xs mb-2 group-hover:text-white transition-colors">
                Corporate Advisory
              </p>
              <p className="text-gray-300/60 text-xs font-serif italic">
                NCLT • Mergers • Arbitration
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Required animations (Tailwind custom classes) ===== */}
      <style>{`
        @keyframes slowZoom { 
          0% { transform: scale(1.05); } 
          100% { transform: scale(1.12); } 
        }
        .animate-slow-zoom { animation: slowZoom linear infinite; }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 700ms ease-out both; }

        @keyframes floatSlow {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(12px, -10px, 0); }
        }
        .animate-float-slow { animation: floatSlow 10s ease-in-out infinite; }
        .animate-float-slower { animation: floatSlow 14s ease-in-out infinite; }

        @keyframes bounceSubtle {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }
        .animate-bounce-subtle { animation: bounceSubtle 1.6s ease-in-out infinite; }
      `}</style>
    </section>
  );
};
