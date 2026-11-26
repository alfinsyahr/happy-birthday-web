"use client";

import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { content } from "@/config/content";
import EnvelopeGate from "@/components/EnvelopeGate";
import MusicPlayer, { MusicHandle } from "@/components/MusicPlayer";
import Motes from "@/components/Motes";
import Hero from "@/components/Hero";
import Messages from "@/components/Messages";
import Stickers from "@/components/Stickers";
import Letter from "@/components/Letter";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const music = useRef<MusicHandle>(null);

  const handleOpen = () => {
    music.current?.play(); // dipanggil dari klik → lolos aturan autoplay browser
    setOpened(true);
    window.scrollTo(0, 0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative">
        <Motes />
        <MusicPlayer ref={music} visible={opened} />

        <AnimatePresence>
          {!opened && <EnvelopeGate key="gate" onOpen={handleOpen} />}
        </AnimatePresence>

        {opened && (
          <div className="relative z-10">
            <Hero />
            <Messages />
            <Stickers />
            <Letter />
            <footer className="px-6 pb-16 pt-8 text-center text-sm text-blush/40">
              {content.footer}
            </footer>
          </div>
        )}
      </main>
    </MotionConfig>
  );
}
