import { motion } from "framer-motion";
import { useState } from "react";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiPostgresql, SiRedis, SiGraphql, SiDocker,
  SiCloudflare, SiFigma, SiVite, SiPython, SiVercel,
} from "react-icons/si";
import type { IconType } from "react-icons";

type Skill = { name: string; icon: IconType; color: string };

const groups: { label: string; kicker: string; items: Skill[] }[] = [
  {
    label: "Frontend Craft",
    kicker: "Interfaces & motion",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Framer Motion", icon: SiFramer, color: "#A855F7" },
      { name: "Vite", icon: SiVite, color: "#B04AFB" },
    ],
  },
  {
    label: "Backend & Data",
    kicker: "APIs & persistence",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
      { name: "Postgres", icon: SiPostgresql, color: "#4169E1" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
      { name: "GraphQL", icon: SiGraphql, color: "#E535AB" },
      { name: "Python", icon: SiPython, color: "#FFD343" },
    ],
  },
  {
    label: "Platform & Design",
    kicker: "Cloud & pixels",
    items: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    ],
  },
];

export function Skills() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="skills" className="relative mx-auto w-full max-w-[1400px] px-6 py-40 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-[#AAB4D3]">02 — Toolkit</div>
          <h2 className="mt-4 max-w-2xl font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
            Tools of the <span className="text-gradient">trade</span>.
          </h2>
        </div>
        <p className="max-w-sm text-[#AAB4D3]">
          A curated stack — grouped by how I actually use it. Hover to feel it come alive.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {groups.map((g, gi) => (
          <motion.div
            key={g.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: gi * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-[32px] border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-transparent p-7 backdrop-blur-xl"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br from-[#6366F1]/30 to-[#A855F7]/20 opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />

            <div className="relative">
              <div className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#AAB4D3]">
                0{gi + 1} — {g.kicker}
              </div>
              <h3 className="mt-3 font-display text-3xl font-semibold text-white">{g.label}</h3>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {g.items.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = active === s.name;
                  return (
                    <motion.button
                      key={s.name}
                      data-magnetic
                      onMouseEnter={() => setActive(s.name)}
                      onMouseLeave={() => setActive(null)}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                      className="relative flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
                      style={{
                        boxShadow: isActive
                          ? `0 12px 30px -12px ${s.color}66, inset 0 0 0 1px ${s.color}40`
                          : undefined,
                      }}
                    >
                      <Icon
                        className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: s.color }}
                      />
                      <span className="text-[10px] font-medium uppercase tracking-widest text-white/70">
                        {s.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
