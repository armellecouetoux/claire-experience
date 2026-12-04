"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { archive } from "@/data/claire";
import type { ArchiveItem } from "@/lib/archive";
import { MaskLines, Reveal, SectionMeta, T } from "../ui";

const ROT = [-2.5, 1.8, -1.2, 2.6, -1.8, 1, -2.2, 2];
const MAT = ["bg-paper", "bg-white", "bg-paper", "bg-white"];

function Tile({ item, i, onOpen }: { item: ArchiveItem; i: number; onOpen: () => void }) {
  return (
    <Reveal delay={(i % 4) * 0.06} className="mb-6 break-inside-avoid md:mb-10">
      <motion.button
        onClick={onOpen}
        style={{ rotate: ROT[i % ROT.length] }}
        whileHover={{ rotate: 0, scale: 1.035, zIndex: 5 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={`group relative block w-full p-2 pb-3 text-left shadow-[0_14px_30px_-16px_rgb(0_0_0/0.5)] md:p-3 ${MAT[i % MAT.length]}`}
        aria-label={`Open ${item.type === "video" ? "video" : "photo"}: ${item.alt}`}
      >
        {i % 3 === 0 && <span className="tape -top-2.5 left-6 rotate-[-8deg]" />}
        {i % 3 === 2 && <span className="tape -top-2.5 right-6 rotate-[6deg]" />}
        <div className="relative overflow-hidden bg-paper-2" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          {item.type === "image" ? (
            <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <>
              {item.poster ? (
                <Image src={item.poster} alt={item.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              ) : (
                <video src={item.src} muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
              )}
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-paper/90 text-ink transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                </span>
              </span>
              <span className="absolute left-2 top-2 bg-ink px-1.5 py-0.5 label text-paper">Video</span>
            </>
          )}
        </div>
        <div className="mt-2.5 flex items-start justify-between gap-3 px-0.5">
          <span className="serif-i text-[15px] leading-tight md:text-base">{item.caption ? <T>{item.caption}</T> : null}</span>
          <span className="label shrink-0 text-muted">{item.date ? <T>{item.date}</T> : String(i + 1).padStart(2, "0")}</span>
        </div>
      </motion.button>
    </Reveal>
  );
}

function Lightbox({ items, index, setIndex }: { items: ArchiveItem[]; index: number; setIndex: (i: number | null) => void }) {
  const item = items[index];
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => { setDir(d); setIndex((index + d + items.length) % items.length); }, [index, items.length, setIndex]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; prevFocus?.focus(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, setIndex]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
    else if (info.offset.y > 120) setIndex(null);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Archive viewer"
      className="fixed inset-0 z-[85] flex flex-col bg-ink text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex h-14 shrink-0 items-center justify-between px-4 md:px-8">
        <span className="label">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} — The Archive</span>
        <button ref={closeRef} onClick={() => setIndex(null)} className="flex items-center gap-2 label" aria-label="Close viewer">
          Fermer <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.figure
            key={item.src}
            custom={dir}
            initial={{ opacity: 0, x: dir * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            drag
            dragSnapToOrigin
            dragElastic={0.6}
            onDragEnd={onDragEnd}
            className="flex h-full max-h-full w-full cursor-grab flex-col items-center justify-center active:cursor-grabbing"
          >
            {item.type === "image" ? (
              <div className="relative h-full max-h-[72svh] w-full">
                <Image src={item.src} alt={item.alt} fill sizes="100vw" className="pointer-events-none select-none object-contain" priority />
              </div>
            ) : (
              <video
                src={item.src}
                poster={item.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[72svh] max-w-full"
              />
            )}
            <figcaption className="mt-5 flex w-full max-w-3xl items-baseline justify-between gap-6 px-2">
              <span className="serif-i text-xl md:text-2xl">{item.caption ? <T>{item.caption}</T> : null}</span>
              {item.date && <span className="label shrink-0 text-paper/60"><T>{item.date}</T></span>}
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <button onClick={() => go(-1)} className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-paper/30 p-3 transition-colors hover:bg-paper hover:text-ink md:block" aria-label="Previous">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={() => go(1)} className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-paper/30 p-3 transition-colors hover:bg-paper hover:text-ink md:block" aria-label="Next">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="flex shrink-0 items-center justify-between px-4 py-4 md:hidden">
        <button onClick={() => go(-1)} className="label flex items-center gap-1 p-2" aria-label="Previous"><ChevronLeft className="h-4 w-4" /> Préc.</button>
        <span className="label text-paper/50">Glisse</span>
        <button onClick={() => go(1)} className="label flex items-center gap-1 p-2" aria-label="Next">Suiv. <ChevronRight className="h-4 w-4" /></button>
      </div>
    </motion.div>
  );
}

export default function Archive({ items }: { items: ArchiveItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="archive" className="tex-dots relative mx-auto max-w-[1600px] scroll-mt-12 px-4 py-20 md:px-8 md:py-28" aria-labelledby="archive-title">
      <SectionMeta no="03" name="The Archive" />
      <div className="mt-10 grid gap-6 md:grid-cols-12 md:items-end">
        <h2 id="archive-title" className="md:col-span-9">
          <MaskLines lines={["Memories are"]} lineClassName="display text-[17vw] md:text-[10vw]" />
          <MaskLines lines={["better when"]} delay={0.08} lineClassName="serif-i text-[15vw] md:text-[8.5vw] leading-[0.9] lowercase text-red" />
          <MaskLines lines={["shared."]} delay={0.16} lineClassName="display text-[17vw] md:text-[10vw]" />
        </h2>
        <Reveal className="md:col-span-3">
          {archive.intro && <p className="serif-i text-xl leading-snug"><T>{archive.intro}</T></p>}
          <p className="label mt-4 text-muted">{items.length} souvenirs · tap to open</p>
        </Reveal>
      </div>

      {items.length === 0 ? (
        <p className="mt-16 border border-dashed border-ink/40 p-10 text-center label">Les archives attendent — add photos to /public/media/archive</p>
      ) : (
        <div className="mt-14 columns-2 gap-4 md:mt-20 md:columns-3 md:gap-8 lg:columns-4">
          {items.map((it, i) => <Tile key={it.src} item={it} i={i} onOpen={() => setOpen(i)} />)}
        </div>
      )}

      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} setIndex={setOpen} />}</AnimatePresence>
    </section>
  );
}
