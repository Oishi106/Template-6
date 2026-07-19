import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export function Navigation() {
  const { scrollY } = useScroll();
  const pad = useTransform(scrollY, [0, 200], [14, 8]);
  const scale = useTransform(scrollY, [0, 200], [1, 0.94]);
  const [active, setActive] = useState("home");
  const listRef = useRef<HTMLUListElement | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const el = list.querySelector<HTMLElement>(`[data-item="${active}"]`);
    if (el) {
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        opacity: 1,
      });
    }
  }, [active]);

  return (
    <motion.nav
      style={{ scale }}
      className="fixed left-1/2 top-4 z-[70] -translate-x-1/2"
    >
      <motion.div
        style={{ paddingTop: pad, paddingBottom: pad }}
        className="glass flex items-center gap-1 rounded-full px-2 shadow-[0_10px_40px_-10px_rgba(99,102,241,0.35)]"
      >
        <ul ref={listRef} className="relative flex items-center gap-1 px-1">
          <motion.span
            className="absolute top-1/2 -z-0 h-9 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#6366F1]/25 to-[#A855F7]/25 ring-1 ring-white/10"
            animate={{ left: indicator.left, width: indicator.width, opacity: indicator.opacity }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          />
          {items.map((it) => (
            <li key={it.id} className="relative z-10">
              <a
                data-item={it.id}
                href={`#${it.id}`}
                data-magnetic
                className={`relative inline-flex h-9 items-center rounded-full px-3.5 text-xs font-semibold uppercase tracking-wider transition-colors sm:text-[13px] ${
                  active === it.id ? "text-white" : "text-[#AAB4D3] hover:text-white"
                }`}
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.nav>
  );
}
