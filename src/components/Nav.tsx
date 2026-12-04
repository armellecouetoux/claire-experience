"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "./chapters";

export default function Nav({ onSecret }: { onSecret: () => void }) {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(CHAPTERS[0]);
  const [open, setOpen] = useState(false);
  const taps = useRef<number[]>([]);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          const c = CHAPTERS.find((c) => c.id === e.target.id);
          if (c) setCurrent(c);
        }
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    CHAPTERS.forEach((c) => { const el = document.getElementById(c.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  // Hidden detail: tap the logo 5 times quickly.
  const tapLogo = () => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 1600), now];
    if (taps.current.length >= 5) { taps.current = []; onSecret(); }
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: visible ? 0 : -80 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-sm border-b border-ink/15"
      >
        <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between px-4 md:px-8">
          <button onClick={tapLogo} className="display text-xl tracking-tight" aria-label="Back to top">
            T<span className="text-honey">C</span>E
          </button>
          <AnimatePresence mode="wait">
            <motion.span
              key={current.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="label hidden sm:block"
              aria-live="polite"
            >
              {current.no} / {String(CHAPTERS.length).padStart(2, "0")} — {current.name}
            </motion.span>
          </AnimatePresence>
          <button onClick={() => setOpen(true)} className="label flex items-center gap-2" aria-haspopup="dialog" aria-expanded={open}>
            <span className="sm:hidden">{current.no}/{String(CHAPTERS.length).padStart(2, "0")}</span> Sommaire <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-honey" />
          </button>
        </div>
        <motion.div style={{ scaleX: progress }} className="h-[2px] origin-left bg-honey" />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Sommaire"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[80] bg-ink text-paper overflow-y-auto"
          >
            <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 md:px-8 h-12 border-b border-paper/20">
              <span className="label">Sommaire</span>
              <button onClick={() => setOpen(false)} className="label" autoFocus>Fermer ✕</button>
            </div>
            <nav className="mx-auto max-w-[1600px] px-4 md:px-8 py-8">
              <ol>
                {CHAPTERS.map((c, i) => (
                  <motion.li
                    key={c.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.04 }}
                    className="border-b border-paper/15"
                  >
                    <a
                      href={`#${c.id}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-3 md:py-4"
                    >
                      <span className="label text-paper/50 w-8">{c.no}</span>
                      <span className="display text-[13vw] md:text-[6.5vw] transition-colors group-hover:text-honey group-focus-visible:text-honey">
                        {c.name}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
