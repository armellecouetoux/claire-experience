"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { claireEffect } from "@/data/claire";
import { MaskLines, Reveal, SectionMeta, T } from "../ui";

const PALETTE = [
  "bg-honey text-paper",
  "bg-paper text-ink",
  "bg-blue text-paper",
  "bg-butter text-ink",
  "bg-ink text-paper",
  "bg-sage text-ink",
];
const TILT = [-2, 1.5, -1, 2, -1.5, 1];

function FlipCard({ i, category, front, back }: { i: number; category: string; front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  const color = PALETTE[i % PALETTE.length];
  return (
    <Reveal delay={(i % 3) * 0.08} className={i % 3 === 1 ? "md:translate-y-16" : ""}>
      <motion.button
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${category}. ${flipped ? "Showing the story — tap to flip back" : "Tap to reveal the story"}`}
        style={{ rotate: TILT[i % TILT.length], perspective: 1200 }}
        whileHover={{ rotate: 0, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="relative block aspect-[4/5] w-full text-left"
      >
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Front */}
          <div className={`absolute inset-0 flex flex-col justify-between p-5 md:p-7 ${color}`} style={{ backfaceVisibility: "hidden" }}>
            <div className="flex justify-between label">
              <span>No. {String(i + 1).padStart(2, "0")}</span>
              <span>{category}</span>
            </div>
            <p className="display text-[13vw] leading-[0.86] md:text-[4.3vw]"><T>{front}</T></p>
            <span className="label opacity-70">Touche pour révéler ↻</span>
          </div>
          {/* Back */}
          <div
            className={`absolute inset-0 flex flex-col justify-between border border-ink bg-paper p-5 text-ink md:p-7`}
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            aria-hidden={!flipped}
          >
            <span className="label text-red">{category} — l&rsquo;histoire</span>
            <p className="serif text-2xl leading-[1.2] md:text-[1.7rem]"><T>{back}</T></p>
            <span className="label opacity-60">Retourner ↺</span>
          </div>
        </motion.div>
      </motion.button>
    </Reveal>
  );
}

export default function ClaireEffect() {
  const words = [...claireEffect.ticker, ...claireEffect.ticker];
  return (
    <section id="effect" className="relative scroll-mt-12 overflow-hidden bg-paper-2 py-20 md:py-28" aria-labelledby="effect-title">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <SectionMeta no="03" name="The Claire Effect" />
        <div className="mt-10 grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="effect-title" className="md:col-span-9">
            <MaskLines lines={["The Claire"]} lineClassName="display text-[21vw] md:text-[12vw]" />
            <MaskLines lines={["Effect"]} delay={0.1} lineClassName="display-wide text-[17vw] md:text-[12vw] text-red" />
          </h2>
          <Reveal className="md:col-span-3">
            <p className="serif-i text-xl leading-snug md:text-2xl"><T>{claireEffect.intro}</T></p>
            <p className="label mt-4 text-muted">Effets secondaires possibles : fous rires, soirées qui finissent trop tard.</p>
          </Reveal>
        </div>
      </div>

      {/* Ticker */}
      <div className="my-14 -rotate-2 border-y border-ink bg-honey py-3 text-paper md:my-20" aria-label="Claire's expressions">
        <div className="marquee" style={{ ["--dur" as string]: "26s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {words.map((w, i) => (
                <span key={i} className="display flex items-center whitespace-nowrap px-5 text-5xl md:text-7xl">
                  <T>{w}</T><span className="ml-10 text-butter">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 px-6 pb-16 sm:grid-cols-2 md:grid-cols-3 md:gap-10 md:px-8">
        {claireEffect.cards.map((c, i) => <FlipCard key={i} i={i} {...c} />)}
      </div>
    </section>
  );
}
