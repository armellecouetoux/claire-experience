"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { site, claire } from "@/data/claire";
import { T } from "../ui";

const ease = [0.16, 1, 0.3, 1] as const;

function OrbitBadge() {
  const text = `${site.secondary.toUpperCase()} ✦ `;
  return (
    <div className="relative h-28 w-28 md:h-40 md:w-40" aria-hidden>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="orbit" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="label" style={{ fontSize: 11.2, letterSpacing: "0.12em" }} fill="currentColor">
          <textPath href="#orbit">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative h-10 w-10 md:h-14 md:w-14 rounded-full bg-honey">
          <motion.div
            className="absolute -inset-3"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          >
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-ink" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function Entrance() {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"idle" | "cover" | "hold">("idle");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const enter = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { document.getElementById("meet")?.scrollIntoView(); return; }
    setPhase("cover");
  };

  const name = claire.firstName.toUpperCase();

  return (
    <section id="entrance" ref={ref} className="relative min-h-svh overflow-hidden" aria-label="The Entrance">
      {/* Masthead */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 1 }}
        className="mx-auto flex max-w-[1600px] items-center justify-between border-b border-ink/80 px-4 py-3 md:px-8 label"
      >
        <span>The Claire Experience</span>
        <span className="hidden md:inline"><T>{site.edition}</T></span>
        <span><T>{site.date}</T></span>
      </motion.div>

      <motion.div style={{ y, opacity: fade }} className="mx-auto flex min-h-[calc(100svh-45px)] max-w-[1600px] flex-col justify-between px-4 pb-6 pt-6 md:px-8 md:pb-10">
        <div className="relative">
          <h1 className="sr-only">The Claire Experience</h1>
          <div aria-hidden>
            <div className="flex items-end justify-between">
              <span className="block overflow-hidden">
                <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.3 }} className="display block text-[16vw] md:text-[9vw]">
                  The
                </motion.span>
              </span>
              <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 1.2, ease, delay: 1.1 }} className="-mb-4 md:mb-0">
                <OrbitBadge />
              </motion.div>
            </div>
            <div className="display-wide flex text-[19.5vw] leading-[0.8] text-red select-none">
              {name.split("").map((ch, i) => (
                <span key={i} className="overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="inline-block cursor-default"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    whileHover={{ y: "-8%", rotate: i % 2 ? 4 : -4, transition: { type: "spring", stiffness: 400, damping: 12 } }}
                    transition={{ duration: 1.1, ease, delay: 0.45 + i * 0.06 }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </div>
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.8 }} className="display block text-right text-[16vw] md:text-[9vw]">
                Experience
              </motion.span>
            </span>
          </div>
        </div>

        {/* Mobile only: a taped snapshot fills the space the big type leaves */}
        <motion.div
          initial={{ opacity: 0, rotate: 12, y: 40 }}
          animate={{ opacity: 1, rotate: -4, y: 0 }}
          transition={{ delay: 1.2, duration: 1.2, ease }}
          className="relative mx-auto my-6 w-[46%] bg-white p-2 pb-6 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.5)] md:hidden"
          aria-hidden
        >
          <span className="tape -top-2.5 left-1/2 -translate-x-1/2 rotate-[3deg]" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={claire.portraitAlt} alt="" fill sizes="46vw" className="object-cover" priority />
          </div>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 1, ease }}
            className="serif-i text-3xl leading-[1.05] md:col-span-6 md:text-5xl"
          >
            {site.tagline}
            <span lang="fr" className="mt-3 block text-xl text-red md:text-2xl">{site.taglineFr}</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1, ease }}
            className="flex flex-col gap-5 md:col-span-5 md:col-start-8"
          >
            <p className="max-w-sm text-[15px] leading-relaxed text-ink/80"><T>{site.intro}</T></p>
            <button
              onClick={enter}
              className="group relative flex w-full items-center justify-between overflow-hidden rounded-full bg-ink px-6 py-4 text-paper md:w-auto md:self-start md:px-8"
            >
              <span className="absolute inset-0 translate-y-full bg-honey transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
              <span className="relative label text-[0.8rem] tracking-[0.2em] transition-colors group-hover:text-ink">Enter Claire&rsquo;s World</span>
              <ArrowDownRight className="relative ml-6 h-5 w-5 transition-transform group-hover:rotate-[-45deg] group-hover:text-ink" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Curtain transition */}
      <AnimatePresence>
        {phase !== "idle" && (
          <motion.div
            key="curtain"
            className="fixed inset-0 z-[90] grid place-items-center bg-honey text-ink"
            initial={{ clipPath: "circle(0% at 50% 85%)" }}
            animate={{ clipPath: "circle(150% at 50% 85%)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={() => {
              if (phase === "cover") {
                document.getElementById("meet")?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
                setPhase("hold");
                setTimeout(() => setPhase("idle"), 1100);
              }
            }}
          >
            <div className="text-center">
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="label mb-4">
                Bienvenue dans
              </motion.p>
              <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.45, duration: 0.8, ease }} className="display-wide text-[14vw] md:text-[9vw]">
                {name}&rsquo;s<br />World
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
