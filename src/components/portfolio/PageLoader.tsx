import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageLoader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-background"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1, transition: { duration: 1.1, ease: [0.7, 0, 0.2, 1] } }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#06B6D4]"
          />
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
              className="font-display text-4xl tracking-tight text-white sm:text-6xl"
            >
              <span className="text-gradient">Alex</span>{" "}
              <span className="text-white/80">Hart</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              className="mt-3 text-xs uppercase tracking-[0.4em] text-[#AAB4D3]"
            >
              Portfolio · 2026
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
