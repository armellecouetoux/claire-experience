"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { claire, type Social } from "@/data/claire";
import { isPlaceholder, stripBrackets } from "@/lib/content";
import { MaskLines, Reveal, SectionMeta, T } from "../ui";

const SOCIAL_STYLE: Record<Social["platform"], { mark: string; cls: string }> = {
  instagram: { mark: "Ig", cls: "bg-rose text-ink" },
  tiktok: { mark: "Tk", cls: "bg-ink text-paper" },
  linkedin: { mark: "In", cls: "bg-blue text-paper" },
  website: { mark: "W", cls: "bg-butter text-ink" },
};

function SocialCard({ s, i }: { s: Social; i: number }) {
  const st = SOCIAL_STYLE[s.platform];
  const live = !!s.url && !isPlaceholder(s.url);
  const inner = (
    <>
      <div className="flex items-start justify-between">
        <span className="label opacity-80">{String(i + 1).padStart(2, "0")} — {s.label}</span>
        {live ? <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" /> : <span lang="fr" className="label opacity-60">Bientôt</span>}
      </div>
      <span className="display-wide block text-[16vw] leading-none sm:text-[11vw] lg:text-[7vw] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2 group-hover:-rotate-3">
        {st.mark}
      </span>
      <div className="flex flex-col gap-1 border-t border-current/30 pt-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
        <T className="min-w-0 [overflow-wrap:anywhere] text-sm font-semibold sm:text-base">{s.handle}</T>
        <span className="label opacity-70">{live ? "Visiter" : "Lien à venir"}</span>
      </div>
    </>
  );
  const cls = `group flex aspect-[4/5] flex-col justify-between p-5 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 ${st.cls}`;
  return (
    <Reveal delay={i * 0.08}>
      {live ? (
        <a href={s.url} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${claire.firstName} on ${s.label} (opens in a new tab)`}>{inner}</a>
      ) : (
        <div className={`${cls} cursor-default`} aria-label={`${s.label}: link coming soon`}>{inner}</div>
      )}
    </Reveal>
  );
}

function FactRow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-ink py-3">
      <dt className="label pt-1">{title}</dt>
      <dd className="text-[15px] leading-snug">{children}</dd>
    </div>
  );
}

export default function MeetClaire() {
  const [alt, setAlt] = useState(false);
  const introPh = isPlaceholder(claire.intro);
  const intro = introPh ? stripBrackets(claire.intro) : claire.intro;

  return (
    <section id="meet" className="relative mx-auto max-w-[1600px] scroll-mt-12 px-4 pb-24 pt-20 md:px-8 md:pt-28" aria-labelledby="meet-title">
      <SectionMeta no="02" name="Meet Claire" />

      <div className="mt-10 grid gap-10 md:grid-cols-12">
        <h2 id="meet-title" className="md:col-span-7">
          <MaskLines lines={["Who is", "Claire,"]} lineClassName="display text-[24vw] md:text-[12.5vw]" />
          <MaskLines lines={["really?"]} delay={0.2} lineClassName="serif-i text-[20vw] md:text-[10vw] leading-[0.85] text-red lowercase" />
        </h2>

        <Reveal className="relative md:col-span-4 md:col-start-9 md:mt-16" delay={0.15}>
          <button
            onClick={() => setAlt((a) => !a)}
            className="group relative block w-full rotate-[2deg] bg-paper p-3 pb-12 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:rotate-0"
            aria-label="Portrait of Claire — tap to see another photo"
          >
            <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
              {[claire.portrait, claire.portraitAlt].map((src, i) => (
                <motion.div key={src} className="absolute inset-0" initial={false} animate={{ opacity: (alt ? 1 : 0) === i ? 1 : 0, scale: (alt ? 1 : 0) === i ? 1 : 1.06 }} transition={{ duration: 0.6 }}>
                  <Image src={src} alt={i === 0 ? `Portrait of ${claire.firstName}` : `Another portrait of ${claire.firstName}`} fill sizes="(min-width: 768px) 33vw, 92vw" className="object-cover" priority={i === 0} />
                </motion.div>
              ))}
            </div>
            <span className="absolute bottom-3 left-3 right-3 flex justify-between text-left label">
              <T>{claire.portraitCaption}</T>
              <span className="text-red shrink-0 pl-2">{alt ? "↺" : "Touche ↻"}</span>
            </span>
          </button>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className={`serif text-[1.55rem] leading-[1.25] md:text-[2.1rem] ${introPh ? "ph" : ""}`}>
            <span className="display float-left mr-3 mt-1 text-[5.2rem] leading-[0.75] text-red not-italic md:text-[7.5rem]" aria-hidden>
              {intro.charAt(0)}
            </span>
            <span className="sr-only">{intro.charAt(0)}</span>
            {intro.slice(1)}
          </p>
          {claire.introMore && (
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/85 md:columns-1"><T>{claire.introMore}</T></p>
          )}
        </Reveal>

        <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
          <div className="mb-3 flex items-baseline justify-between">
            <span lang="fr" className="display text-3xl">Fiche d&rsquo;identité</span>
            <span className="label text-muted">Fig. A</span>
          </div>
          <dl className="border-b border-ink">
            <FactRow title="Caractère">
              <ul className="flex flex-wrap gap-x-2 gap-y-1">
                {claire.personality.map((p, i) => <li key={i}><T>{p}</T>{i < claire.personality.length - 1 && <span className="text-red"> /</span>}</li>)}
              </ul>
            </FactRow>
            <FactRow title="Passions">
              <ul className="flex flex-wrap gap-1.5">
                {claire.passions.map((p, i) => <li key={i} className="rounded-full border border-ink/40 px-2.5 py-0.5 text-sm"><T>{p}</T></li>)}
              </ul>
            </FactRow>
            {claire.professional.description && (
              <FactRow title="Son univers">
                <T>{claire.professional.description}</T>
              </FactRow>
            )}
          </dl>
        </Reveal>
      </div>

      <Reveal className="mb-4 mt-20 md:mt-32">
        <blockquote className="mx-auto max-w-5xl text-center">
          <span className="display-wide block text-[18vw] leading-[0.6] text-red md:text-[9vw]" aria-hidden>“</span>
          <p className="serif-i text-3xl leading-[1.1] md:text-6xl"><T>{claire.pullQuote}</T></p>
          <footer className="label mt-6">— <T>{claire.pullQuoteBy}</T></footer>
        </blockquote>
      </Reveal>

    </section>
  );
}
