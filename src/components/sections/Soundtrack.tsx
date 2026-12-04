"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { soundtrack, claire } from "@/data/claire";
import { spotifyEmbed, isPlaceholder } from "@/lib/content";
import Halos from "../Halos";
import { MaskLines, Reveal, SectionMeta, T } from "../ui";

function Vinyl({ spinning }: { spinning: boolean }) {
  return (
    <svg viewBox="0 0 400 400" className={`h-full w-full ${spinning ? "spin-vinyl" : ""}`} aria-hidden>
      <circle cx="200" cy="200" r="198" fill="#241002" />
      {Array.from({ length: 26 }).map((_, i) => (
        <circle key={i} cx="200" cy="200" r={190 - i * 4.4} fill="none" stroke="#4e2a12" strokeWidth="0.8" />
      ))}
      <path d="M200 20 A180 180 0 0 1 380 200" fill="none" stroke="#efeae0" strokeOpacity="0.12" strokeWidth="18" />
      <circle cx="200" cy="200" r="74" fill="#eebb48" />
      <circle cx="200" cy="200" r="70" fill="none" stroke="#381905" strokeOpacity="0.25" />
      <text x="200" y="182" textAnchor="middle" fill="#381905" style={{ font: "700 13px 'JetBrains Mono', monospace", letterSpacing: "0.15em" }}>THE SOUND OF</text>
      <text x="200" y="226" textAnchor="middle" fill="#381905" style={{ font: "900 38px 'Archivo Variable', sans-serif", fontVariationSettings: "'wdth' 125" }}>{claire.firstName.toUpperCase()}</text>
      <circle cx="200" cy="200" r="6" fill="#fdf9cc" />
    </svg>
  );
}

export default function Soundtrack() {
  const [open, setOpen] = useState<number | null>(0);
  const [spinning, setSpinning] = useState(true);
  const embed = soundtrack.playlistUrl ? spotifyEmbed(soundtrack.playlistUrl) : null;

  return (
    <section id="soundtrack" className="tex-lines relative isolate scroll-mt-12 overflow-hidden bg-ink py-20 text-paper md:py-28" aria-labelledby="sound-title">
      <Halos colors={["#eebb48", "#c8dbfc", "#eebb48"]} opacity={0.25} />
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <SectionMeta no="04" name="The Soundtrack" dark />
        <h2 id="sound-title" className="mt-10">
          <MaskLines lines={["The sound"]} lineClassName="display text-[22vw] md:text-[12vw]" />
          <MaskLines lines={["of Claire."]} delay={0.1} lineClassName="serif-i text-[18vw] md:text-[10vw] leading-[0.9] text-honey" />
        </h2>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <button
                onClick={() => setSpinning((s) => !s)}
                className="mx-auto block aspect-square w-[78%] max-w-md md:w-full"
                aria-label={spinning ? "Pause the record" : "Spin the record"}
              >
                <Vinyl spinning={spinning} />
              </button>
              {soundtrack.intro && <p className="serif-i mt-8 text-xl leading-snug text-paper/85 md:text-2xl"><T>{soundtrack.intro}</T></p>}
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {embed && (
              <Reveal className="mb-10">
                <iframe
                  title="Claire's playlist on Spotify"
                  src={embed}
                  width="100%"
                  height="352"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  className="rounded-xl border-0"
                />
              </Reveal>
            )}

            <div className="flex items-baseline justify-between border-b border-paper/30 pb-3">
              <span className="display text-3xl">Face A</span>
              <span className="label text-paper/50">{soundtrack.songs.length} titres · tap to play on Spotify</span>
            </div>
            <ol>
              {soundtrack.songs.map((s, i) => {
                const isOpen = open === i;
                const hasNote = !!s.note;
                return (
                  <li key={i} className="border-b border-paper/20">
                    <div className="group flex w-full items-center gap-4 py-4">
                      <button
                        onClick={() => hasNote && setOpen(isOpen ? null : i)}
                        aria-expanded={hasNote ? isOpen : undefined}
                        disabled={!hasNote}
                        className="flex min-w-0 flex-1 items-center gap-4 text-left disabled:cursor-default"
                      >
                        <span className="label w-6 shrink-0 text-paper/50">{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0 flex-1">
                          <span className="display block text-3xl leading-none transition-colors group-hover:text-honey md:text-4xl"><T>{s.title}</T></span>
                          <span className="label mt-1 block text-paper/60"><T>{s.artist}</T></span>
                        </span>
                        {hasNote && <Plus className={`h-5 w-5 shrink-0 transition-transform duration-500 ${isOpen ? "rotate-45 text-honey" : ""}`} />}
                      </button>
                      {s.url && (
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex shrink-0 items-center gap-1.5 rounded-full border border-paper/40 px-3 py-2 label transition-colors hover:border-honey hover:bg-honey hover:text-ink"
                          aria-label={`Écouter ${s.title} sur Spotify (nouvel onglet)`}
                        >
                          Écouter <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && hasNote && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className={`serif-i pb-5 pl-10 pr-4 text-lg leading-snug text-paper/85 ${isPlaceholder(s.note) ? "" : ""}`}>
                            <T>{s.note}</T>
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
