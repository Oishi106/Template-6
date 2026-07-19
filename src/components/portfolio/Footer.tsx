import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { Github, Linkedin, Facebook } from "lucide-react";
import { useEffect, useState } from "react";

export function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative overflow-hidden pb-14 pt-32">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="animate-gradient-x bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#06B6D4] bg-clip-text font-display text-[16vw] font-semibold leading-[0.9] tracking-tighter text-transparent sm:text-[12vw]"
        >
          Let's create.
        </motion.h2>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
          <div className="text-sm text-[#AAB4D3]">
            © {new Date().getFullYear()} Alex Hart. Crafted with care in Lisbon.
          </div>
          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: "https://github.com", color: "#ffffff", glow: "rgba(255,255,255,0.5)" },
              { icon: Linkedin, href: "https://linkedin.com", color: "#0A66C2", glow: "rgba(10,102,194,0.65)" },
              { icon: Facebook, href: "https://facebook.com", color: "#1877F2", glow: "rgba(24,119,242,0.65)" },
              { icon: Mail, href: "mailto:hello@alexhart.dev", color: "#EA4335", glow: "rgba(234,67,53,0.65)" },
            ].map(({ icon: Icon, href, color, glow }, i) => (
              <motion.a
                key={i}
                href={href}
                data-magnetic
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                whileHover={{ scale: 1.15, y: -6 }}
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#AAB4D3] transition-all duration-300 hover:bg-white/10"
                style={{
                  ["--sc" as string]: color,
                  ["--sg" as string]: glow,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = color;
                  e.currentTarget.style.color = color;
                  e.currentTarget.style.boxShadow = `0 8px 30px -6px ${glow}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "";
                  e.currentTarget.style.color = "";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        data-magnetic
        initial={false}
        animate={{ opacity: show ? 1 : 0, y: show ? 0 : 20, pointerEvents: show ? "auto" : "none" }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 right-6 z-[75] inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#6366F1] to-[#A855F7] text-white shadow-[0_10px_40px_-10px_rgba(168,85,247,0.7)]"
        aria-label="Back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </motion.button>
    </footer>
  );
}
