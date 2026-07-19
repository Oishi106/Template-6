import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Award } from "lucide-react";
import c1 from "@/assets/cert-1.jpg";
import c2 from "@/assets/cert-2.jpg";
import c3 from "@/assets/cert-3.jpg";
import c4 from "@/assets/cert-4.jpg";
import c5 from "@/assets/cert-5.jpg";
import c6 from "@/assets/cert-6.jpg";

const certs = [
  { title: "Advanced React Patterns", issuer: "Frontend Masters", accent: "#F59E0B", image: c1 },
  { title: "AWS Solutions Architect", issuer: "Amazon Web Services", accent: "#06B6D4", image: c2 },
  { title: "Product Design Foundations", issuer: "IDF", accent: "#A855F7", image: c3 },
  { title: "Google UX Design", issuer: "Google", accent: "#10B981", image: c4 },
  { title: "Meta Frontend Developer", issuer: "Meta", accent: "#F43F5E", image: c5 },
  { title: "Postgres Deep Dive", issuer: "Timescale", accent: "#22D3EE", image: c6 },
];

const achievements = [
  { value: 40, suffix: "+", label: "Projects shipped" },
  { value: 250, suffix: "k", label: "Users touched" },
  { value: 12, suffix: "", label: "Design awards" },
  { value: 99, suffix: "%", label: "Client retention" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-6xl font-semibold text-gradient sm:text-7xl">
      {display}
      {suffix}
    </span>
  );
}

export function Certifications() {
  return (
    <section className="relative mx-auto w-full max-w-[1400px] px-6 py-40 sm:px-10">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="glass group relative overflow-hidden rounded-3xl p-8"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#A855F7]/30 blur-3xl" />
            <Counter value={a.value} suffix={a.suffix} />
            <div className="mt-2 text-sm uppercase tracking-widest text-[#AAB4D3]">{a.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-[#AAB4D3]">05 — Certifications</div>
          <h2 className="mt-4 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
            Kept <span className="text-gradient">sharp</span>.
          </h2>
        </div>
        <Award className="hidden h-16 w-16 text-[#A855F7] sm:block" />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-xl transition-shadow duration-500"
            style={{
              boxShadow: `0 20px 60px -30px ${c.accent}55`,
            }}
          >
            {/* Accent glow */}
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
              style={{ background: c.accent }}
            />

            {/* Certificate image frame */}
            <div className="relative overflow-hidden rounded-2xl">
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/60 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            </div>

            {/* Text */}
            <div className="relative mt-6 px-1 pb-2">
              <div
                className="text-[11px] font-semibold uppercase tracking-[0.28em]"
                style={{ color: c.accent }}
              >
                {c.issuer}
              </div>
              <div className="mt-2 font-display text-2xl font-semibold leading-tight text-white">
                {c.title}
              </div>
            </div>

            {/* Hover border */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: `linear-gradient(135deg, ${c.accent}20, transparent 40%, ${c.accent}10)`,
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
