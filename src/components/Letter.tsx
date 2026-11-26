"use client";

import { motion } from "framer-motion";
import { content } from "@/config/content";

export default function Letter() {
  const { title, paragraphs, closing } = content.letter;

  return (
    <section className="mx-auto max-w-xl px-8 pb-28 pt-12">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6 }}
        className="text-balance font-serif text-4xl font-light italic leading-tight text-blush sm:text-5xl"
      >
        {title}
      </motion.h2>

      <div className="mt-12 space-y-8">
        {paragraphs.map((paragraph, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4 }}
            className="font-serif text-xl leading-loose text-blush/90 sm:text-2xl sm:leading-loose"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 2 }}
        className="mt-20 text-center font-serif text-4xl font-light italic text-gold sm:text-5xl"
      >
        {closing}
      </motion.p>
    </section>
  );
}
