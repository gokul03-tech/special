import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Crown } from 'lucide-react';
import FloatingAtmosphere from './FloatingAtmosphere';
import CinematicIntroBanner from './CinematicIntroBanner';

export default function OpeningExperience({ onComplete }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'opening' | 'welcome'

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    setTimeout(() => {
      setStage('welcome');
    }, 1050);
    setTimeout(() => {
      onComplete();
    }, 3200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.85, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-crimson bg-cinematic-mesh px-6 py-10 text-center text-ivory"
    >
      <FloatingAtmosphere theme="dark" density="normal" />

      {/* Soft ambient golden & burgundy halos */}
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-burgundy/65 blur-3xl -top-24 -left-24" />
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-gold/15 blur-3xl -bottom-24 -right-24" />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <CinematicIntroBanner className="mb-5 h-[150px] w-full sm:h-[180px]" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-wine/75 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          <span>Our Digital Scrapbook • For Azghai</span>
          <Crown className="h-3.5 w-3.5 text-gold" />
        </motion.div>

        <AnimatePresence mode="wait">
          {stage !== 'welcome' ? (
            <motion.div
              key="envelope-stage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.65 }}
              className="flex flex-col items-center"
            >
              {/* Story Opening Lines */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7 }}
                className="font-serif text-xl sm:text-2xl italic text-ivory/85 leading-relaxed"
              >
                Some stories are written in books.
                <br />
                Ours started in a Java Lab...
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.75 }}
                className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-ivory"
              >
                A little world, made just for you, <span className="text-gold">Azghai ❤️</span>
              </motion.h1>

              {/* Interactive Animated Burgundy & Gold Envelope */}
              <div
                onClick={handleOpen}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpen();
                  }
                }}
                aria-label="Open my surprise envelope"
                className="group relative my-8 h-52 w-80 sm:h-56 sm:w-96 cursor-pointer select-none perspective-[1000px]"
              >
                {/* Floating burst hearts when opening */}
                {stage === 'opening' &&
                  Array.from({ length: 10 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0.9, y: 0, x: 0, scale: 0.6 }}
                      animate={{
                        opacity: 0,
                        y: -120 - (i % 3) * 35,
                        x: (i - 4.5) * 26,
                        scale: 1.2,
                      }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                      className="pointer-events-none absolute left-1/2 top-1/3 z-30 text-gold"
                    >
                      <Heart className="h-4 w-4 fill-gold" />
                    </motion.div>
                  ))}

                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-gold/25 via-roseRed/30 to-burgundy/45 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-75" />

                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-gold/45 bg-gradient-to-br from-burgundy via-crimson to-wine shadow-cinematic">
                  {/* Inner Rising Warm Ivory Card */}
                  <motion.div
                    initial={{ y: 24, opacity: 0.9 }}
                    animate={
                      stage === 'opening'
                        ? { y: -48, opacity: 1, scale: 1.03 }
                        : { y: 24, opacity: 0.94 }
                    }
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-5 top-5 bottom-4 flex flex-col items-center justify-center rounded-xl border border-gold/45 bg-ivory p-5 shadow-md text-crimson"
                  >
                    <Heart className="mb-2 h-5 w-5 text-roseRed fill-roseRed/75" />
                    <p className="font-handwriting text-3xl text-crimson">For Azghai</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-burgundy/75">
                      Nov 8, 2024 → Forever
                    </p>
                  </motion.div>

                  {/* Envelope Front Pocket */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-wine via-burgundy to-crimson border-t border-gold/30"
                    style={{
                      clipPath: 'polygon(0 28%, 50% 0%, 100% 28%, 100% 100%, 0 100%)',
                    }}
                  />

                  {/* Animated Top Flap */}
                  <motion.div
                    animate={
                      stage === 'opening'
                        ? { rotateX: 180, zIndex: 0 }
                        : { rotateX: 0, zIndex: 20 }
                    }
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: 'top center',
                      clipPath: 'polygon(0 0, 100% 0, 50% 62%)',
                    }}
                    className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-roseRed/45 via-burgundy to-crimson border-b border-gold/40"
                  />

                  {/* Champagne Gold Wax Heart Seal */}
                  <motion.div
                    animate={
                      stage === 'opening' ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.35 }}
                    className="absolute left-1/2 top-[48%] z-30 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ivory/80 bg-gradient-to-br from-gold to-[#9c7742] text-wine shadow-lg group-hover:scale-110 transition-transform"
                  >
                    <Heart className="h-5 w-5 fill-current" />
                  </motion.div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleOpen}
                className="btn-romantic px-8 py-3.5 text-sm sm:text-base tracking-wider shadow-glow"
              >
                <Sparkles className="h-4 w-4 text-gold" />
                OPEN MY SURPRISE
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="welcome-reveal"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="py-16"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.7 }}
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-gold shadow-glow border border-gold/40"
              >
                <Heart className="h-8 w-8 fill-roseRed text-roseRed" />
              </motion.div>
              <h2 className="font-serif text-4xl sm:text-6xl font-semibold tracking-tight text-ivory">
                Welcome to your world, <span className="text-gold">Azghai.</span>
              </h2>
              <p className="mt-4 font-handwriting text-2xl sm:text-3xl text-gold">
                From a Java Lab exam to every memory we keep…
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
