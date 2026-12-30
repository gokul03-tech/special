import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Cloud, ArrowRight, RotateCcw } from 'lucide-react';
import FloatingAtmosphere from './FloatingAtmosphere';
import Heart3D from './Heart3D';

const FUNNY_MESSAGES = [
  'Oops! You missed me! 😂',
  'Nice try, madam!',
  'That button is on vacation!',
  'Are you really trying to reject this cuteness? 🥺',
];

function GlossyHeartWithArrow({ isCelebrating }) {
  return (
    <motion.div
      animate={
        isCelebrating
          ? { scale: [1, 1.22, 0.94, 1.16, 1], rotate: [0, -6, 6, -3, 0] }
          : { y: [0, -10, 0], scale: [1, 1.03, 1] }
      }
      transition={
        isCelebrating
          ? { duration: 0.95, ease: 'easeInOut' }
          : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative mx-auto w-56 sm:w-64 select-none"
      aria-label="Glossy pink heart with a cute arrow"
    >
      {/* Floating heart burst on OKIE */}
      {isCelebrating &&
        Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1, y: 20, x: 0, scale: 0.5 }}
            animate={{
              opacity: 0,
              y: -120 - (i % 4) * 28,
              x: (i - 5.5) * 28,
              scale: 1.35,
            }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: (i % 3) * 0.05 }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-30 text-rose"
          >
            <Heart className="h-5 w-5 fill-rose" />
          </motion.div>
        ))}

      <svg
        viewBox="0 0 280 220"
        className="w-full h-auto drop-shadow-[0_22px_34px_rgba(217,149,178,0.45)]"
      >
        <defs>
          <radialGradient id="glossyPink" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#D6AD72" />
            <stop offset="40%" stopColor="#9E354B" />
            <stop offset="82%" stopColor="#9E354B" />
            <stop offset="100%" stopColor="#9E354B" />
          </radialGradient>
          <linearGradient id="arrowShaft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5EBDD" />
            <stop offset="50%" stopColor="#D6AD72" />
            <stop offset="100%" stopColor="#D6AD72" />
          </linearGradient>
        </defs>

        {/* Back half of the cute arrow (behind heart) */}
        <g transform="rotate(-22 140 110)">
          <line
            x1="12"
            y1="110"
            x2="115"
            y2="110"
            stroke="url(#arrowShaft)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Arrow feathers */}
          <path d="M22 110 L8 95 L26 99 L38 110 L26 121 L8 125 Z" fill="#9E354B" stroke="#350B18" strokeWidth="1.5" />
          <path d="M36 110 L24 98 L40 101 L50 110 L40 119 L24 122 Z" fill="#F5EBDD" stroke="#350B18" strokeWidth="1.5" />
        </g>

        {/* Main glossy 3D pink heart */}
        <path
          d="M140 190 C140 190 54 138 54 78 C54 44 80 22 108 22 C125 22 135 31 140 44 C145 31 155 22 172 22 C200 22 226 44 226 78 C226 138 140 190 140 190 Z"
          fill="url(#glossyPink)"
          stroke="#F5EBDD"
          strokeWidth="4"
        />

        {/* Glossy specular highlights */}
        <ellipse
          cx="98"
          cy="60"
          rx="18"
          ry="10"
          transform="rotate(-32 98 60)"
          fill="#FFFFFF"
          opacity="0.55"
        />
        <circle cx="84" cy="80" r="5" fill="#FFFFFF" opacity="0.48" />

        {/* Cute happy eyes on the heart */}
        {isCelebrating ? (
          <>
            <path d="M108 98 Q116 88 124 98" stroke="#350B18" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M156 98 Q164 88 172 98" stroke="#350B18" strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="116" cy="96" r="6.5" fill="#350B18" />
            <circle cx="114" cy="93.5" r="2.3" fill="#FFFFFF" />
            <circle cx="164" cy="96" r="6.5" fill="#350B18" />
            <circle cx="162" cy="93.5" r="2.3" fill="#FFFFFF" />
          </>
        )}
        <ellipse cx="101" cy="110" rx="9" ry="5.5" fill="#D6AD72" opacity="0.7" />
        <ellipse cx="179" cy="110" rx="9" ry="5.5" fill="#D6AD72" opacity="0.7" />
        <path
          d="M128 112 Q140 124 152 112"
          stroke="#350B18"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Front half of arrow (piercing out right side) */}
        <g transform="rotate(-22 140 110)">
          <line
            x1="196"
            y1="110"
            x2="256"
            y2="110"
            stroke="url(#arrowShaft)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <polygon points="274,110 246,94 252,110 246,126" fill="#D6AD72" stroke="#350B18" strokeWidth="1.5" />
        </g>
      </svg>
    </motion.div>
  );
}

export default function FunnyHeartChallenge({ onComplete, onBack }) {
  const [answeredYes, setAnsweredYes] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [funnyMessage, setFunnyMessage] = useState('');
  const [dodgePos, setDodgePos] = useState(null); // { x, y } fixed viewport coordinates when dodging
  const noBtnRef = useRef(null);

  const dodgeButton = useCallback((e) => {
    // Prevent accidental mobile tap from clicking through
    if (e?.type === 'touchstart') {
      e.preventDefault();
    }

    const btnEl = noBtnRef.current;
    const btnWidth = btnEl ? btnEl.offsetWidth : 170;
    const btnHeight = btnEl ? btnEl.offsetHeight : 54;
    const padding = 20;

    const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
    const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

    const nextX = Math.floor(padding + Math.random() * Math.max(1, maxX - padding));
    const nextY = Math.floor(
      Math.max(padding + 60, padding + Math.random() * Math.max(1, maxY - padding - 60))
    );

    setDodgePos({ x: nextX, y: Math.min(nextY, maxY) });
    setFunnyMessage(FUNNY_MESSAGES[dodgeCount % FUNNY_MESSAGES.length]);
    setDodgeCount((c) => c + 1);
  }, [dodgeCount]);

  // Keep dodging button safely inside viewport if resized
  useEffect(() => {
    if (!dodgePos) return;
    const handleResize = () => {
      const btnEl = noBtnRef.current;
      const w = btnEl ? btnEl.offsetWidth : 170;
      const h = btnEl ? btnEl.offsetHeight : 54;
      setDodgePos((prev) =>
        prev
          ? {
              x: Math.min(Math.max(16, prev.x), Math.max(16, window.innerWidth - w - 16)),
              y: Math.min(Math.max(16, prev.y), Math.max(16, window.innerHeight - h - 16)),
            }
          : null
      );
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [dodgePos]);

  const handleOkie = () => {
    if (answeredYes) return;
    setAnsweredYes(true);
    setDodgePos(null);
    confetti({
      particleCount: 95,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#F5EBDD', '#9E354B', '#D6AD72', '#D6AD72', '#F5EBDD'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.65 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-wine bg-cinematic-mesh px-5 py-8 text-center text-ivory"
    >
      <FloatingAtmosphere density="normal" />

      {/* Cute drifting background clouds */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [-12, 18, -12] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 left-6 sm:left-16 text-white/65"
      >
        <Cloud className="h-16 w-16 sm:h-24 sm:w-24 fill-white/60" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ x: [14, -14, 14] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-14 right-6 sm:right-20 text-white/60"
      >
        <Cloud className="h-20 w-20 sm:h-28 sm:w-28 fill-white/55" />
      </motion.div>

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!answeredYes ? (
            <motion.div
              key="challenge-question"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-wine/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-gold shadow-sm backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Security Check</span>
              </span>

              <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-bold tracking-tight text-ivory">
                WAITTTT!!! 🛑
              </h1>

              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-gold">
                ONE LAST QUESTION...
              </h2>

              <div className="my-3 w-full max-w-[320px]">
                <Heart3D className="h-[230px] sm:h-[260px] w-full" />
              </div>

              <p className="max-w-lg font-serif text-xl sm:text-2xl font-medium text-ivory leading-relaxed">
                Are you ready to enter your little world and tolerate unlimited cuteness? 🥺❤️
              </p>

              {/* Funny dodge message */}
              <div className="mt-3 min-h-[28px]">
                <AnimatePresence mode="wait">
                  {funnyMessage && (
                    <motion.p
                      key={dodgeCount}
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="inline-block rounded-full bg-ivory/90 px-4 py-1 text-sm font-semibold text-crimson shadow-sm border border-gold/40"
                    >
                      {funnyMessage}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOkie}
                  className="btn-romantic px-9 py-4 text-base sm:text-lg shadow-glow"
                >
                  <span>OKIE ❤️</span>
                </motion.button>

                {/* Placeholder keeps layout balanced when NOT OKAY starts floating */}
                {!dodgePos && (
                  <button
                    ref={noBtnRef}
                    type="button"
                    onMouseEnter={dodgeButton}
                    onTouchStart={dodgeButton}
                    onClick={dodgeButton}
                    className="rounded-full border-2 border-gold/40 bg-ivory/90 px-8 py-4 text-base sm:text-lg font-semibold text-crimson shadow-sm transition-transform hover:scale-105"
                  >
                    NOT OKAY 🙄
                  </button>
                )}
              </div>

              {/* Discreet keyboard-friendly back option */}
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="mt-7 inline-flex items-center gap-1.5 text-xs text-ivory/70 hover:text-gold underline underline-offset-4"
                >
                  <RotateCcw className="h-3 w-3" />
                  Back to Agreement
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="challenge-yes"
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-dark rounded-[2.5rem] border-2 border-gold/40 px-7 py-9 sm:px-12 sm:py-11 shadow-envelope"
            >
              <GlossyHeartWithArrow isCelebrating />

              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-bold text-ivory">
                YAYYYYY! I KNEW IT! 😂❤️
              </h2>

              <p className="mt-3 font-handwriting text-3xl text-gold">
                Good girl! Your next surprise is waiting...
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={onComplete}
                className="btn-romantic mt-7 px-9 py-3.5 text-base shadow-glow"
              >
                <span>NEXT</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mischievous dodging NOT OKAY button (kept strictly inside viewport) */}
      {!answeredYes && dodgePos && (
        <motion.button
          ref={noBtnRef}
          type="button"
          initial={{ left: dodgePos.x, top: dodgePos.y, scale: 0.9 }}
          animate={{ left: dodgePos.x, top: dodgePos.y, scale: [1, 1.12, 0.96, 1] }}
          transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          style={{ position: 'fixed', zIndex: 60 }}
          onMouseEnter={dodgeButton}
          onTouchStart={dodgeButton}
          onClick={dodgeButton}
          aria-label="Not okay mischievous button"
          className="rounded-full border-2 border-gold/50 bg-ivory px-7 py-3.5 text-sm sm:text-base font-semibold text-crimson shadow-envelope"
        >
          NOT OKAY 🙄
        </motion.button>
      )}
    </motion.div>
  );
}
