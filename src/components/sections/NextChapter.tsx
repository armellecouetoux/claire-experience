"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Shuffle } from "lucide-react";
import { nextChapter } from "@/data/claire";
import { isPlaceholder } from "@/lib/content";
import Halos from "../Halos";
import { MaskLines, Reveal, SectionMeta, T } from "../ui";

function Ticket({ place, image, why, i }: { place: string; image?: string; why?: string; i: number }) {
  return (
    <Reveal delay={i * 0.1}>
      <article className="relative bg-paper text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0/0.55)]" style={{ rotate: `${i % 2 ? 1.2 : -1.2}deg` }}>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={image} alt={place} fill sizes="(min-width: 768px) 45vw, 92vw" className="object-cover transition-transform duration-[1.2s] hover:scale-105" />
          </div>
        )}
        <div className="flex">
          <div className="min-w-0 flex-1 p-5">
            <p className="label text-red">Destination {String(i + 1).padStart(2, "0")}</p>
            <p className="display mt-2 text-[13vw] leading-none sm:text-5xl md:text-6xl"><T>{place}</T></p>
            {why && <p className="mt-3 text-sm leading-snug text-ink/80"><T>{why}</T></p>}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function NextChapter() {
  const [pi, setPi] = useState(-1);
  const predictions = nextChapter.predictions.filter((p) => !isPlaceholder(p));

  const reveal = () => {
    const n = predictions.length;
    setPi((p) => (n === 1 ? 0 : (p + 1 + Math.floor(Math.random() * (n - 1))) % n));
  };

  return (
    <section id="next" className="tex-lines relative isolate scroll-mt-12 overflow-clip bg-blue py-20 text-ink md:py-28" aria-labelledby="next-title">
      <Halos colors={["#fdf9cc", "#eebb48", "#fdf9cc"]} opacity={0.5} />
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <SectionMeta no="05" name="The Next Chapter" />
        <h2 id="next-title" className="mt-10">
          <MaskLines lines={["To be"]} lineClassName="display text-[25vw] md:text-[13vw]" />
          <MaskLines lines={["continued…"]} delay={0.1} lineClassName="serif-i text-[19vw] md:text-[10vw] leading-[0.9] text-ink" />
        </h2>
        {nextChapter.intro && <p className="serif-i mt-6 max-w-xl text-xl"><T>{nextChapter.intro}</T></p>}

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-14 md:mt-24 md:grid-cols-12">
          <div className="md:col-span-5">
            <p lang="fr" className="label mb-6 text-ink/70">{nextChapter.wishesTitle}</p>
            <ul lang="fr" className="border-t border-ink/25">
              {nextChapter.wishes.map((w, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <li className="flex items-baseline gap-4 border-b border-ink/25 py-4">
                    <span className="text-ink/60">✦</span>
                    <span className="serif-i text-2xl leading-tight md:text-[2rem]"><T>{w}</T></span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p lang="fr" className="label mb-6 text-ink/70">{nextChapter.placesTitle}</p>
            <div className="space-y-10">
              {nextChapter.places.map((p, i) => <Ticket key={i} i={i} {...p} />)}
            </div>
          </div>
        </div>

        {predictions.length > 0 && (
          <Reveal className="mt-20 max-w-2xl">
            <div className="flex min-h-[20rem] flex-col justify-between border-2 border-paper p-6 md:p-8">
              <div className="flex items-baseline justify-between">
                <p lang="fr" className="display text-4xl">Prédictions</p>
                <span className="label text-paper/60">Météo officielle</span>
              </div>
              <div className="my-8 min-h-[6rem]" aria-live="polite">
                <AnimatePresence mode="wait">
                  {pi < 0 ? (
                    <motion.p key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="serif-i text-2xl text-paper/70">
                      L&rsquo;univers a deux ou trois choses à te dire sur l&rsquo;année qui vient…
                    </motion.p>
                  ) : (
                    <motion.p key={pi} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="serif text-3xl leading-tight md:text-4xl">
                      <T>{predictions[pi]}</T>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <button onClick={reveal} className="group flex items-center justify-between rounded-full bg-butter px-6 py-4 text-ink">
                <span className="label text-[0.8rem]">{pi < 0 ? "Révéler une prédiction" : "Encore une"}</span>
                <Shuffle className="h-5 w-5 transition-transform duration-500 group-hover:rotate-180" />
              </button>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
