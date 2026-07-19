import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";

const experience = [
  {
    role: "Senior Product Engineer",
    company: "Aurora Labs",
    period: "2023 — Present",
    detail: "Leading design engineering. Shipped the flagship analytics product from zero to 12k paying teams.",
  },
  {
    role: "Full Stack Developer",
    company: "Halo (YC W22)",
    period: "2021 — 2023",
    detail: "Owned the payments UI stack. Reduced perceived latency by 40% through motion and streaming APIs.",
  },
  {
    role: "Freelance Developer",
    company: "Independent",
    period: "2019 — 2021",
    detail: "Worked with 20+ startups on marketing sites, MVPs, and design systems.",
  },
];

const education = [
  {
    school: "École 42",
    degree: "Software Engineering",
    period: "2019 — 2021",
    detail: "Peer-to-peer curriculum, C · systems · algorithms.",
  },
  {
    school: "University of Porto",
    degree: "BSc, Computer Science",
    period: "2015 — 2019",
    detail: "Graduated with distinction. Thesis on procedural animation.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto w-full max-w-[1400px] px-6 py-40 sm:px-10">
      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-5">
          <div className="text-xs uppercase tracking-[0.4em] text-[#AAB4D3]">04 — Journey</div>
          <h2 className="mt-4 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
            A <span className="text-gradient">timeline</span> of chapters.
          </h2>
          <p className="mt-6 max-w-md text-[#AAB4D3]">
            Companies I've helped build, and the classrooms where the discipline
            started. Each stop shaped a specific muscle.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-[#AAB4D3]">
            <Sparkles className="h-3.5 w-3.5 text-[#A855F7]" /> Experience
          </div>
          <div className="relative pl-8">
            <div className="absolute left-2 top-2 h-full w-px bg-gradient-to-b from-[#6366F1] via-[#A855F7] to-transparent" />
            {experience.map((e, i) => (
              <motion.div
                key={e.role}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative mb-8 last:mb-0"
              >
                <span className="absolute -left-8 top-2 flex h-4 w-4 -translate-x-1/2 items-center justify-center">
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-[#A855F7]/40" />
                  <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-[#6366F1] to-[#A855F7] ring-2 ring-[#0B1020]" />
                </span>
                <div className="glass rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <div className="font-display text-xl font-semibold text-white">{e.role}</div>
                      <div className="mt-0.5 text-sm text-[#06B6D4]">{e.company}</div>
                    </div>
                    <div className="text-xs uppercase tracking-widest text-[#AAB4D3]">{e.period}</div>
                  </div>
                  <p className="mt-3 text-sm text-[#AAB4D3]">{e.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Open for internship panel (design-brief requirement) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mt-10 overflow-hidden rounded-3xl p-8"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#6366F1] via-[#A855F7] to-[#06B6D4] opacity-90 animate-gradient-x" />
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 45%)" }} />
            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="text-xs uppercase tracking-[0.4em] text-white/70">Status</div>
                <div className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                  Open for internship & collaboration
                </div>
              </div>
              <a href="#contact" data-magnetic className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1020] shadow-lg">
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Education */}
          <div className="mt-16">
            <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-[#AAB4D3]">
              <GraduationCap className="h-3.5 w-3.5 text-[#06B6D4]" /> Education
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {education.map((ed, i) => (
                <motion.div
                  key={ed.school}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`glass rounded-2xl p-6 ${i % 2 === 1 ? "sm:mt-10" : ""}`}
                >
                  <div className="text-xs uppercase tracking-widest text-[#AAB4D3]">{ed.period}</div>
                  <div className="mt-2 font-display text-xl font-semibold text-white">{ed.school}</div>
                  <div className="mt-0.5 text-sm text-[#A855F7]">{ed.degree}</div>
                  <p className="mt-3 text-sm text-[#AAB4D3]">{ed.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
