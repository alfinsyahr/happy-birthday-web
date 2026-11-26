"use client";

import { motion } from "framer-motion";
import { content } from "@/config/content";

export default function Messages() {
  return (
    <section aria-label="Pesan untukmu">
      {content.messages.map((message, i) => (
        <div
          key={i}
          className="flex min-h-[65svh] items-center justify-center px-8"
        >
          <motion.p
            initial={{ opacity: 0, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="max-w-2xl text-balance text-center font-serif text-3xl font-light italic leading-snug text-blush sm:text-5xl"
          >
            {message}
          </motion.p>
        </div>
      ))}
    </section>
  );
}
