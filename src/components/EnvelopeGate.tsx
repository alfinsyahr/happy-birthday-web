"use client";

import { motion } from "framer-motion";
import { content } from "@/config/content";

export default function EnvelopeGate({ onOpen }: { onOpen: () => void }) {
  const { title, button, hint } = content.gate;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-night px-8 text-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.4, ease: "easeInOut" }}
    >
      <span
        aria-hidden
        className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose shadow-[0_0_24px_8px_rgba(229,143,163,0.45)]"
      />
      <p className="mt-10 font-serif text-3xl font-light italic text-blush sm:text-4xl">
        {title}
      </p>
      <button
        onClick={onOpen}
        className="mt-10 rounded-full border border-rose/50 px-9 py-3 text-sm tracking-wide text-blush transition hover:border-rose hover:bg-rose/10"
      >
        {button}
      </button>
      <p className="mt-6 text-xs text-blush/40">{hint}</p>
    </motion.div>
  );
}
