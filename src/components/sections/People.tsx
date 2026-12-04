"use client";

import Image from "next/image";
import { people, type Person } from "@/data/claire";
import { isPlaceholder } from "@/lib/content";
import { MaskLines, Reveal, SectionMeta, T } from "../ui";

const STYLES = [
  "bg-paper border border-ink",
  "bg-butter",
  "bg-white",
  "bg-rose",
  "bg-paper border border-ink",
  "bg-sage",
];

function Monogram({ name }: { name: string }) {
  const initials = isPlaceholder(name)
    ? "?"
    : name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-paper display-wide text-2xl" aria-hidden>
      {initials}
    </div>
  );
}

function Card({ p, i }: { p: Person; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid md:mb-8">
      <article className={`p-6 md:p-8 ${STYLES[i % STYLES.length]}`}>
        <header className="flex items-center gap-4">
          {p.photo ? (
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
              <Image src={p.photo} alt={isPlaceholder(p.name) ? "Photo of a friend" : `Photo of ${p.name}`} fill sizes="64px" className="object-cover" />
            </div>
          ) : (
            <Monogram name={p.name} />
          )}
          <div className="min-w-0">
            <h3 className="display text-3xl leading-none md:text-4xl"><T>{p.name}</T></h3>
            <p className="label mt-1.5 opacity-70"><T>{p.relation}</T></p>
          </div>
          <span className="label ml-auto self-start opacity-50">{String(i + 1).padStart(2, "0")}</span>
        </header>

        <p className="serif mt-6 text-2xl leading-[1.2] md:text-[1.65rem]">
          <span className="text-red">“</span><T>{p.message}</T><span className="text-red">”</span>
        </p>

        {p.memory && (
          <div className="mt-6 border-t border-current/25 pt-4">
            <p className="label mb-2 opacity-70">Souvenir préféré</p>
            <p className="text-[15px] leading-relaxed"><T>{p.memory}</T></p>
          </div>
        )}

        <div className="mt-6">
          <p className="label mb-2 opacity-70">Claire en trois mots</p>
          <ul className="flex flex-wrap gap-2">
            {p.threeWords.map((w, k) => (
              <li key={k} className={`rounded-full px-3 py-1 text-sm font-semibold ${k === 1 ? "bg-honey text-paper" : "bg-ink text-paper"}`}>
                <T>{w}</T>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export default function People() {
  return (
    <section id="people" className="relative scroll-mt-12 border-t border-ink bg-paper py-20 md:py-28" aria-labelledby="people-title">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <SectionMeta no="05" name="The People" />
        <div className="mt-10 grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="people-title" className="md:col-span-10">
            <MaskLines lines={["It takes a village"]} lineClassName="display text-[14vw] md:text-[9vw]" />
            <MaskLines lines={["to love Claire."]} delay={0.1} lineClassName="serif-i text-[13vw] md:text-[8vw] leading-[0.95] text-red" />
          </h2>
          <Reveal className="md:col-span-2">
            <p className="label text-muted">{people.length} voix · in no particular order</p>
          </Reveal>
        </div>
        <div className="mt-14 columns-1 gap-5 md:mt-20 md:columns-2 md:gap-8 lg:columns-3">
          {people.map((p, i) => <Card key={i} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
