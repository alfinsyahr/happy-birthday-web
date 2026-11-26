"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Candle from "./Candle";
import { content } from "@/config/content";

export default function Hero() {
  const { greeting, name, date, candleButton, wish, scrollHint } = content.hero;
  const [blown, setBlown] = useState(false);

  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 py-16 text-center">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.6 }}
        className="font-serif text-2xl italic text-blush/80 sm:text-3xl"
      >
        {greeting}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.4 }}
        className="mt-3 font-serif text-7xl font-light italic leading-none text-blush sm:text-9xl"
      >
        {name}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 2.4 }}
        className="mt-12 flex flex-col items-center"
      >
        <Candle lit={!blown} />

        <div className="mt-12 min-h-[6rem]">
          {!blown ? (
            <button
              onClick={() => setBlown(true)}
              className="rounded-full border border-gold/50 px-8 py-3 text-sm tracking-wide text-gold transition hover:border-gold hover:bg-gold/10"
            >
              {candleButton}
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, delay: 1 }}
              className="flex flex-col items-center"
            >
              <p className="max-w-sm text-balance font-serif text-xl italic text-gold">
                {wish}
              </p>
              <p className="mt-8 text-xs text-blush/40">{scrollHint}</p>
              <span className="mt-3 block h-10 w-px bg-gradient-to-b from-blush/40 to-transparent" />
            </motion.div>
          )}
        </div>
      </motion.div>

      <p className="mt-8 text-xs text-blush/40">{date}</p>
    </section>
  );
}
