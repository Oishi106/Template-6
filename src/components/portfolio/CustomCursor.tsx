import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setEnabled(canHover);
    if (!canHover) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      setHovering(
        !!(target && target.closest("a, button, [data-magnetic], [role='button'], input, textarea"))
      );
    };

    const raf = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0)`;
      }
      requestAnimationFrame(raf);
    };
    const id = requestAnimationFrame(raf);

    const down = () => setClicking(true);
    const up = () => setClicking(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border transition-[scale,opacity,border-color,background] duration-200 ease-out"
        style={{
          borderColor: hovering ? "rgba(168,85,247,0.9)" : "rgba(255,255,255,0.5)",
          background: hovering
            ? "radial-gradient(circle, rgba(168,85,247,0.18), rgba(6,182,212,0.08) 60%, transparent 70%)"
            : "transparent",
          boxShadow: hovering
            ? "0 0 24px rgba(168,85,247,0.55), inset 0 0 12px rgba(99,102,241,0.35)"
            : "0 0 10px rgba(255,255,255,0.15)",
          scale: hovering ? "1.6" : clicking ? "0.8" : "1",
          transform: "translate3d(-100px,-100px,0)",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-white"
        style={{
          boxShadow: "0 0 8px rgba(255,255,255,0.9)",
        }}
      />
    </>
  );
}
