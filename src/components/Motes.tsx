"use client";

import { useEffect, useState } from "react";

type Mote = {
  left: number;
  size: number;
  dur: number;
  delay: number;
  drift: number;
  opacity: number;
};

// Cahaya kecil yang naik sangat pelan di latar, seperti kunang-kunang.
export default function Motes() {
  const [motes, setMotes] = useState<Mote[]>([]);

  useEffect(() => {
    setMotes(
      Array.from({ length: 22 }, () => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 3,
        dur: 16 + Math.random() * 18,
        delay: -Math.random() * 30,
        drift: (Math.random() - 0.5) * 120,
        opacity: 0.25 + Math.random() * 0.4,
      })),
    );
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {motes.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={
            {
              left: `${m.left}%`,
              width: m.size,
              height: m.size,
              "--dur": `${m.dur}s`,
              "--delay": `${m.delay}s`,
              "--drift": `${m.drift}px`,
              "--o": m.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
