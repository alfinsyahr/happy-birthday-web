'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { content } from '@/config/content';

// Kemiringan, bentuk, dan hiasan dipilih bergantian supaya terlihat seperti stiker yang ditempel sembarang.
const tilts = [-5, 4, -3, 6, -6, 3];
const shapes = [
  'rounded-[2rem]',
  'rounded-full',
  'rounded-[2.5rem]',
  'rounded-[1.25rem]',
];
const badges = ['💗', '✨', '🌷', '🎀', '⭐', '🍓'];

export default function Stickers() {
  const { stickers } = content;
  if (stickers.length === 0) return null;

  return (
    <section aria-label='Foto' className='mx-auto max-w-3xl px-6 py-24'>
      <ul className='flex flex-wrap justify-center gap-x-6 gap-y-14'>
        {stickers.map((sticker, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            className='w-[44%] sm:w-[30%]'
          >
            <div
              style={
                {
                  '--tilt': `${tilts[i % tilts.length]}deg`,
                } as React.CSSProperties
              }
              className='relative rotate-[var(--tilt)] transition-transform duration-300 hover:rotate-0 hover:scale-105 motion-reduce:transition-none'
            >
              <div
                className={`relative aspect-square overflow-hidden border-[6px] border-white bg-plum shadow-[0_8px_24px_rgba(0,0,0,0.45)] ${shapes[i % shapes.length]}`}
              >
                {sticker.image ? (
                  <Image
                    src={sticker.image}
                    alt={sticker.caption || 'Foto kenangan'}
                    fill
                    sizes='(max-width: 640px) 44vw, 220px'
                    className='object-cover'
                  />
                ) : (
                  <div className='grid h-full w-full place-items-center bg-blush/10 p-4 text-center'>
                    <div className='flex flex-col items-center gap-2 text-blush/60'>
                      <svg
                        width='26'
                        height='26'
                        viewBox='0 0 24 24'
                        fill='currentColor'
                        aria-hidden
                      >
                        <path d='M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z' />
                      </svg>
                      <span className='text-xs'>Taruh fotomu di sini</span>
                    </div>
                  </div>
                )}
              </div>

              <span
                aria-hidden
                className='absolute -right-2 -top-3 text-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]'
              >
                {badges[i % badges.length]}
              </span>

              {sticker.caption && (
                <p className='mt-3 text-center font-hand text-xl text-blush/90'>
                  {sticker.caption}
                </p>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
