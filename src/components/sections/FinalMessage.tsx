"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { letter, people, claire, site, universeWords } from "@/data/claire";
import { isPlaceholder } from "@/lib/content";
import Halos from "../Halos";
import { MaskLines, Reveal, SectionMeta, T } from "../ui";

const COLORS = ["text-honey", "text-butter", "text-blue", "text-honey", "text-paper", "text-blue"];

/** The final surprise: every word friends used to describe Claire, in orbit. */
function Universe({ onClose }: { onClose: () => void }) {
  const words = useMemo(() => {
    const fromPeople = people.flatMap((p) => p.threeWords).filter((w) => !isPlaceholder(w));
    const base = [...new Set([...fromPeople, ...universeWords])];
    return base.slice(0, 24);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="A universe for Claire"
      className="fixed inset-0 z-[95] overflow-hidden bg-ink text-paper"
      initial={{ clipPath: "circle(0% at 50% 50%)" }}
      animate={{ clipPath: "circle(150% at 50% 50%)" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* stars */}
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.span
          key={`s${i}`}
          className="absolute h-[2px] w-[2px] rounded-full bg-paper"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%` }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{ duration: 2 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.3 }}
        />
      ))}

      {/* orbiting words */}
      <div className="absolute inset-0 grid place-items-center">
        {words.map((w, i) => {
          const ring = i % 3;
          const r = [30, 40, 50][ring];
          const minPx = [170, 240, 310][ring];
          const dur = [38, 52, 70][ring];
          const start = (360 / words.length) * i + ring * 23;
          return (
            <motion.div
              key={`${w}${i}`}
              className="absolute h-0 w-0"
              initial={{ rotate: start, opacity: 0 }}
              animate={{ rotate: start + (ring === 1 ? -360 : 360), opacity: 1 }}
              transition={{ rotate: { duration: dur, repeat: Infinity, ease: "linear" }, opacity: { delay: 0.8 + i * 0.05, duration: 1 } }}
            >
              <span
                className={`display absolute whitespace-nowrap text-2xl md:text-4xl ${COLORS[i % COLORS.length]}`}
                style={{ transform: `translate(-50%, -50%) translateY(calc(-1 * max(${r}vmin, ${minPx}px)))` }}
              >
                <T>{w}</T>
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-10 grid h-full place-items-center px-6 text-center">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
          <p className="label mb-3 text-paper/60">Au centre de tout</p>
          <p className="display-wide text-[18vw] leading-[0.8] text-honey md:text-[11vw]">{claire.firstName}</p>
          <p lang="fr" className="serif-i mt-4 text-2xl md:text-3xl">Joyeux anniversaire.</p>
          <p className="label mt-3 text-paper/60">{letter.closing}</p>
        </motion.div>
      </div>

      <button onClick={onClose} autoFocus className="absolute right-4 top-4 z-20 flex items-center gap-2 label md:right-8">
        Retour sur terre <X className="h-5 w-5" />
      </button>
    </motion.div>
  );
}

export default function FinalMessage() {
  const [surprise, setSurprise] = useState(false);
  return (
    <section id="final" className="relative scroll-mt-12 pt-20 md:pt-28" aria-labelledby="final-title">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <SectionMeta no="06" name="The Final Message" />
        <h2 id="final-title" className="mx-auto mt-14 max-w-4xl text-center">
          <MaskLines lines={["And if there's one thing"]} lineClassName="serif-i text-[9.5vw] md:text-[4.6vw] leading-[1]" />
          <MaskLines lines={["you should know…"]} delay={0.1} lineClassName="serif-i text-[9.5vw] md:text-[4.6vw] leading-[1] text-red" />
        </h2>

        <article className="mx-auto mt-16 max-w-[38rem] md:mt-24">
          <Reveal><p className="serif text-2xl md:text-3xl"><T>{letter.salutation}</T></p></Reveal>
          <div className="mt-8 space-y-6">
            {letter.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05}>
                <p className="serif text-[1.2rem] leading-[1.7] text-ink/90 md:text-[1.35rem]"><T>{p}</T></p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <p className="serif-i text-xl"><T>{letter.signOff}</T></p>
            <p className="serif-i mt-1 text-4xl text-red md:text-5xl"><T>{letter.signature}</T></p>
          </Reveal>
        </article>
      </div>

      <div className="relative isolate mt-28 overflow-hidden bg-honey px-4 pb-10 pt-16 text-ink md:mt-40 md:px-8 md:pt-24">
        <Halos colors={["#fdf9cc", "#c8dbfc", "#fdf9cc"]} opacity={0.55} />
        <div className="mx-auto max-w-[1600px]">
          <p lang="fr" className="label mb-6 text-ink/70">✦ Joyeux anniversaire ✦</p>
          <MaskLines lines={["Happy Birthday,"]} lineClassName="display text-[17vw] md:text-[11vw]" />
          <MaskLines lines={[`${claire.firstName}.`]} delay={0.1} lineClassName="display-wide text-[19vw] md:text-[17vw]" />
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <Reveal className="md:col-span-7">
              <p className="serif-i text-3xl leading-[1.1] md:text-5xl">{letter.closingLine}</p>
            </Reveal>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.15}>
              <button
                onClick={() => setSurprise(true)}
                className="group flex w-full items-center justify-between rounded-full bg-paper px-6 py-5 text-ink transition-transform hover:-translate-y-0.5"
              >
                <span lang="fr" className="label text-[0.8rem]">Une dernière chose</span>
                <span className="text-2xl text-red transition-transform duration-700 group-hover:rotate-180">✦</span>
              </button>
            </Reveal>
          </div>
          <footer className="mt-20 flex flex-col gap-2 border-t border-ink/30 pt-5 label text-ink/75 sm:flex-row sm:justify-between">
            <span>{site.title} — fait avec amour par <T>{site.madeBy}</T></span>
            <span>Psst : tape « claire » sur un clavier</span>
          </footer>
        </div>
      </div>

      <AnimatePresence>{surprise && <Universe onClose={() => setSurprise(false)} />}</AnimatePresence>
    </section>
  );
}
