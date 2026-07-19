import { motion } from "framer-motion";
import { Coffee, Compass, Quote, Sparkles } from "lucide-react";

const facts = [
  { icon: Compass, label: "Based in", value: "Lisbon, Portugal" },
  { icon: Coffee, label: "Fueled by", value: "Cortado & Vim" },
  { icon: Sparkles, label: "Focus", value: "Product · Motion" },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto w-full max-w-[1400px] px-6 py-40 sm:px-10">
      <div className="grid grid-cols-12 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="col-span-12 lg:col-span-4"
        >
          <div className="sticky top-32">
            <div className="text-xs uppercase tracking-[0.4em] text-[#AAB4D3]">01 — About</div>
            <h2 className="mt-6 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
              A quiet <br />
              <span className="text-gradient">obsession</span> <br />
              with the craft.
            </h2>
          </div>
        </motion.div>

        <div className="col-span-12 space-y-8 lg:col-span-7 lg:col-start-6">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl leading-[1.15] text-white sm:text-4xl"
          >
            I'm a full-stack engineer who thinks like a designer. For five years
            I've been shipping products where <em className="text-gradient not-italic">motion</em>,
            <em className="text-gradient not-italic"> systems</em> and
            <em className="text-gradient not-italic"> narrative</em> converge —
            interfaces that feel inevitable, backends that don't blink.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-xl text-lg leading-relaxed text-[#AAB4D3]"
          >
            My work has powered YC-backed startups and Fortune 500 launches. I
            care about typography, easing curves, database indexes, and the exact
            moment a page becomes interactive.
          </motion.p>

          {/* Quote card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#A855F7]/40 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#6366F1]/40 blur-3xl" />
            <Quote className="h-8 w-8 text-[#A855F7]" />
            <p className="relative mt-4 font-display text-2xl leading-snug text-white sm:text-3xl">
              "Design is how it works. Engineering is how it survives."
            </p>
            <div className="relative mt-6 flex items-center gap-3 text-sm text-[#AAB4D3]">
              <span className="h-px w-8 bg-white/20" />
              A principle I try to live by
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {facts.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass rounded-2xl p-5"
              >
                <f.icon className="h-5 w-5 text-[#06B6D4]" />
                <div className="mt-4 text-[10px] uppercase tracking-widest text-[#AAB4D3]">
                  {f.label}
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-white">{f.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
