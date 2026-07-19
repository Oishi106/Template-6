import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const projects = [
  {
    title: "Aurora Analytics",
    tag: "SaaS · Product",
    year: "2025",
    description:
      "A real-time analytics platform for product teams. Time-series pipeline, cohort explorer, and a design system that flexes from marketing to app.",
    stack: ["Next.js", "TypeScript", "ClickHouse", "Framer"],
    image: p1,
    size: "large",
    accent: "#6366F1",
  },
  {
    title: "Halo Payments",
    tag: "Fintech · Mobile",
    year: "2024",
    description: "Consumer wallet with instant transfers. 4.9★, 250k+ users.",
    stack: ["React Native", "Node", "Stripe"],
    image: p2,
    size: "small",
    accent: "#06B6D4",
  },
  {
    title: "Lumen Landing Kit",
    tag: "Design System · OSS",
    year: "2024",
    description: "Open-source landing framework used by 3k+ devs. Motion-first, accessibility-first.",
    stack: ["React", "Tailwind", "GSAP"],
    image: p3,
    size: "small",
    accent: "#A855F7",
  },
  {
    title: "Nova AI Studio",
    tag: "AI · Platform",
    year: "2023",
    description:
      "A workspace for AI teams to prototype, evaluate, and ship models. Streaming UI, deterministic replays, cost dashboards.",
    stack: ["Next.js", "tRPC", "Python", "Kubernetes"],
    image: p4,
    size: "large",
    accent: "#F43F5E",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto w-full max-w-[1400px] px-6 py-40 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-[#AAB4D3]">03 — Selected work</div>
          <h2 className="mt-4 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
            Recent <span className="text-gradient">chapters</span>.
          </h2>
        </div>
        <p className="max-w-sm text-[#AAB4D3]">
          Four favourites from the archive — products I designed, engineered, and shipped end-to-end.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: typeof projects[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isLarge = project.size === "large";

  const span = isLarge ? "md:col-span-4" : "md:col-span-2";
  // stagger: first big-left, next two small-right stacked, last big-right
  const layoutClass =
    index === 0 ? "md:col-span-4" :
    index === 1 ? "md:col-span-2" :
    index === 2 ? "md:col-span-2" :
    "md:col-span-4";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
        el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }}
      onMouseLeave={() => {
        const el = ref.current;
        if (el) el.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
      }}
      className={`group relative col-span-1 overflow-hidden rounded-[32px] border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-xl transition-all duration-500 ${layoutClass}`}
      style={{ boxShadow: `0 24px 60px -30px ${project.accent}66` }}
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
        style={{ background: project.accent }}
      />

      <div className={`relative grid gap-6 ${isLarge ? "lg:grid-cols-5" : "grid-cols-1"}`}>
        <div className={`relative overflow-hidden rounded-2xl ${isLarge ? "lg:col-span-3" : ""}`}>
          <div className={`w-full overflow-hidden ${isLarge ? "aspect-[16/10]" : "aspect-[16/11]"}`}>
            <img
              src={project.image}
              alt={project.title}
              width={1400}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0B1020]/60 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur">
            {project.year}
          </span>
        </div>

        <div className={`relative flex flex-col justify-between ${isLarge ? "lg:col-span-2" : ""}`}>
          <div>
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: project.accent }}
            >
              {project.tag}
            </div>
            <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-4 text-sm text-[#AAB4D3]">{project.description}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-white/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <a
              data-magnetic
              href="#"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-4 py-2 text-xs font-semibold text-white"
            >
              Case study <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              data-magnetic
              href="#"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white"
            >
              Live <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              data-magnetic
              href="#"
              aria-label="GitHub"
              className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-2 text-white/80"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-2 right-4 font-display text-[7rem] font-bold leading-none tracking-tighter text-white/[0.035]">
        0{index + 1}
      </div>
    </motion.div>
  );
}
