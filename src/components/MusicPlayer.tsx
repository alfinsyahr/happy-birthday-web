"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { content } from "@/config/content";

export type MusicHandle = { play: () => void };

const MusicPlayer = forwardRef<MusicHandle, { visible: boolean }>(
  function MusicPlayer({ visible }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [muted, setMuted] = useState(false);
    const [failed, setFailed] = useState(false);

    useImperativeHandle(ref, () => ({
      play() {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = content.music.volume;
        audio.play().catch(() => setFailed(true));
      },
    }));

    const toggle = () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.muted = !muted;
      setMuted(!muted);
    };

    return (
      <>
        <audio
          ref={audioRef}
          src={content.music.src}
          loop
          preload="auto"
          onError={() => setFailed(true)}
        />
        {visible && !failed && (
          <button
            onClick={toggle}
            aria-label={muted ? "Nyalakan musik" : "Matikan musik"}
            className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-blush/20 bg-plum/80 text-blush backdrop-blur transition hover:border-rose/60"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M11 5 6 9H3v6h3l5 4V5z" />
              {muted ? (
                <path d="m16 9 5 6m0-6-5 6" />
              ) : (
                <>
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                </>
              )}
            </svg>
          </button>
        )}
      </>
    );
  },
);

export default MusicPlayer;
