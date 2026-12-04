"use client";

import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ArchiveItem } from "@/lib/archive";
import Nav from "./Nav";
import Halos from "./Halos";
import Entrance from "./sections/Entrance";
import MeetClaire from "./sections/MeetClaire";
import Archive from "./sections/Archive";
import Soundtrack from "./sections/Soundtrack";
import NextChapter from "./sections/NextChapter";
import FinalMessage from "./sections/FinalMessage";

export default function Experience({ archiveItems }: { archiveItems: ArchiveItem[] }) {
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const toggleSecret = useCallback(() => {
    const on = document.body.classList.toggle("inverted");
    say(on ? "✦ Secret trouvé : Claire, after dark. (Encore une fois pour revenir.)" : "Retour au grand jour.");
  }, [say]);

  // Hidden detail: type C-L-A-I-R-E anywhere on the page.
  useEffect(() => {
    let buf = "";
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, textarea")) return;
      buf = (buf + e.key.toLowerCase()).slice(-6);
      if (buf === "claire") toggleSecret();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSecret]);

  return (
    <MotionConfig reducedMotion="user">
      <Halos fixed colors={["#eebb48", "#c8dbfc", "#eebb48", "#c8dbfc"]} opacity={0.45} />
      <Nav onSecret={toggleSecret} />
      <main>
        <Entrance />
        <MeetClaire />
        <Archive items={archiveItems} />
        <Soundtrack />
        <NextChapter />
        <FinalMessage />
      </main>
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 bg-ink text-paper px-5 py-3 label max-w-[90vw] text-center"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
