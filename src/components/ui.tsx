"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { isPlaceholder, stripBrackets } from "@/lib/content";

/** Renders editable content; [bracketed] placeholders get a soft "to be written" style. */
export function T({ children, className = "" }: { children: string; className?: string }) {
  if (isPlaceholder(children)) {
    return (
      <span className={`ph ${className}`} title="Placeholder — edit in src/data/claire.ts">
        {stripBrackets(children)}
      </span>
    );
  }
  return <span className={className}>{children}</span>;
}

export function Reveal({ delay = 0, y = 28, className, children, ...rest }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose lines slide up from behind a mask. */
export function MaskLines({ lines, className = "", lineClassName = "", delay = 0 }: { lines: string[]; className?: string; lineClassName?: string; delay?: number }) {
  return (
    // The observer sits on the wrapper: the inner lines start clipped, so they can't trigger it themselves.
    <motion.span className={`block ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.08em]">
          <motion.span
            className={`block ${lineClassName}`}
            variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
            transition={{ duration: 1, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function SectionMeta({ no, name, dark = false }: { no: string; name: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-4 label ${dark ? "text-paper/70" : "text-ink/70"}`}>
      <span>§ {no}</span>
      <span className={`h-px flex-1 ${dark ? "bg-paper/30" : "bg-ink/25"}`} />
      <span>{name}</span>
    </div>
  );
}
