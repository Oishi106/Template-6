import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Twitter } from "lucide-react";
import profile from "@/assets/profile.jpg";

const roles = ["Full Stack Developer.", "Product Engineer.", "Motion Craftsman.", "Systems Thinker."];

function useTyping(words: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const speed = deleting ? 40 : 85;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next.length === 0) {
          setDeleting(false);
          setI((v) => v + 1);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, i, words]);

  return text;
}

const chips = ["React", "TypeScript", "Node.js", "Next.js", "Postgres", "Framer", "GSAP", "AWS"];

export function Hero() {
  const typed = useTyping(roles);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 15 });
  const sy = useSpring(my, { stiffness: 80, damping: 15 });
  const rx = useTransform(sy, [-40, 40], [8, -8]);
  const ry = useTransform(sx, [-40, 40], [-8, 8]);

  return (
    <section
      id="home"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 60);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 60);
      }}
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col items-stretch px-6 pt-40 sm:px-10 lg:pt-48"
    >
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
        {/* Left */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.3em] text-[#AAB4D3] backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1, ease: [0.7, 0, 0.2, 1] }}
            className="mt-8 font-display text-[13vw] font-semibold leading-[0.92] tracking-tight text-white sm:text-[9vw] lg:text-[6.4vw]"
          >
            <span className="block">Alex</span>
            <span className="block">
              <span className="text-gradient">Hart</span>
              <span className="text-white/40">.</span>
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 flex items-baseline gap-2 font-display text-2xl text-white sm:text-3xl"
          >
            <span className="text-[#AAB4D3]">I build</span>
            <span className="text-gradient">{typed}</span>
            <span className="animate-caret ml-0.5 inline-block h-7 w-[3px] translate-y-1 bg-[#A855F7] sm:h-8" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-[#AAB4D3]"
          >
            I design and engineer premium digital products — from motion-first
            marketing sites to production SaaS platforms. Obsessed with clarity,
            performance, and the tiny details that make software feel alive.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="/resume.pdf"
              data-magnetic
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(168,85,247,0.6)] transition-transform hover:scale-[1.02]"
            >
              <Download className="h-4 w-4" />
              Download Resume
              <span className="absolute inset-0 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-80" style={{ background: "linear-gradient(90deg,#6366F1,#A855F7)" }} />
            </a>
            <a
              href="#contact"
              data-magnetic
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10"
            >
              Let's talk
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <div className="ml-2 flex items-center gap-3 text-[#AAB4D3]">
              {[
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Mail, href: "#contact" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  data-magnetic
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md lg:col-span-5"
        >
          {/* Rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-ring-spin absolute h-[110%] w-[110%] rounded-full border border-white/10" style={{ borderStyle: "dashed" }} />
            <div className="animate-ring-spin-reverse absolute h-[125%] w-[125%] rounded-full" style={{ background: "conic-gradient(from 0deg, transparent 0deg, rgba(99,102,241,0.35) 60deg, transparent 120deg, rgba(168,85,247,0.35) 200deg, transparent 260deg)", maskImage: "radial-gradient(circle, transparent 58%, black 60%)", WebkitMaskImage: "radial-gradient(circle, transparent 58%, black 60%)" }} />
          </div>

          {/* Glow */}
          <div className="absolute inset-6 rounded-[36px] bg-gradient-to-br from-[#6366F1] to-[#A855F7] opacity-40 blur-2xl" />

          {/* Image card */}
          <div className="glass relative h-full w-full overflow-hidden rounded-[32px] p-2">
            <img
              src={profile}
              alt="Portrait of Alex Hart"
              width={1024}
              height={1280}
              className="h-full w-full rounded-[24px] object-cover"
            />
            <div className="pointer-events-none absolute inset-2 rounded-[24px] bg-gradient-to-t from-[#0B1020] via-transparent to-transparent" />
          </div>

          {/* Floating stat cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -left-6 top-10 rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="text-[10px] uppercase tracking-widest text-[#AAB4D3]">Experience</div>
            <div className="mt-1 font-display text-2xl font-semibold text-white">5+ years</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="glass absolute -right-4 bottom-14 rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="text-[10px] uppercase tracking-widest text-[#AAB4D3]">Projects</div>
            <div className="mt-1 font-display text-2xl font-semibold">
              <span className="text-gradient">40+</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="glass absolute -bottom-2 left-6 rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />
              <div className="text-[10px] uppercase tracking-widest text-[#AAB4D3]">Currently</div>
            </div>
            <div className="mt-1 text-sm font-semibold text-white">Shipping Aurora v2</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Tech chips marquee */}
      <div className="relative mt-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0B1020] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0B1020] to-transparent" />
        <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-3">
          {[...chips, ...chips, ...chips].map((c, i) => (
            <span
              key={i}
              className="glass whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium text-[#AAB4D3]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
