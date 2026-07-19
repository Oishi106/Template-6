import { useEffect, useMemo, useRef, useState } from "react";

export function AuroraBackground() {
  const spotRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onMove = (e: MouseEvent) => {
      const el = spotRef.current;
      if (!el) return;
      el.style.setProperty("--x", e.clientX + "px");
      el.style.setProperty("--y", e.clientY + "px");
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: 60 }).map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 6,
        duration: Math.random() * 4 + 3,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-background" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Aurora blobs */}
      <div className="absolute -top-40 -left-40 h-[70vh] w-[70vh] rounded-full bg-[#6366F1] opacity-[0.35] blur-[140px] animate-aurora" />
      <div className="absolute top-1/3 -right-40 h-[60vh] w-[60vh] rounded-full bg-[#A855F7] opacity-[0.28] blur-[160px] animate-aurora-2" />
      <div className="absolute bottom-0 left-1/3 h-[55vh] w-[55vh] rounded-full bg-[#06B6D4] opacity-[0.22] blur-[160px] animate-aurora" />

      {/* Stars */}
      {mounted &&
        stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              top: s.top + "%",
              left: s.left + "%",
              width: s.size + "px",
              height: s.size + "px",
              animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
              opacity: 0.4,
              boxShadow: "0 0 6px rgba(255,255,255,0.6)",
            }}
          />
        ))}

      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Mouse spotlight */}
      <div
        ref={spotRef}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(99,102,241,0.15), transparent 60%)",
        }}
      />
    </div>
  );
}
