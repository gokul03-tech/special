import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import FloatingAtmosphere from './FloatingAtmosphere';
import CinematicIntroBanner from './CinematicIntroBanner';
import SceneFrame from '../three/SceneFrame';

function PlushTeddy3D({ isJumping, isWaving }) {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 180);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ y: 80, scale: 0.75, opacity: 0 }}
      animate={
        isJumping
          ? { y: [0, -38, 0, -22, 0], scale: [1, 1.07, 0.96, 1.04, 1], opacity: 1 }
          : { y: [0, -8, 0], scale: 1, opacity: 1 }
      }
      transition={
        isJumping
          ? { duration: 0.9, ease: 'easeInOut' }
          : {
              y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
              scale: { type: 'spring', stiffness: 190, damping: 12 },
              opacity: { duration: 0.45 },
            }
      }
      className="relative mx-auto w-60 sm:w-72 select-none"
      aria-label="Cute animated virtual teddy bear waving"
    >
      {/* Heart-throwing burst on click */}
      {isJumping &&
        Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1, y: 40, x: 0, scale: 0.6 }}
            animate={{
              opacity: 0,
              y: -110 - (i % 3) * 28,
              x: (i - 3.5) * 32,
              scale: 1.25,
            }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="pointer-events-none absolute left-1/2 top-1/3 z-30 text-rose"
          >
            <Heart className="h-5 w-5 fill-rose" />
          </motion.div>
        ))}

      <svg viewBox="0 0 260 280" className="w-full h-auto drop-shadow-[0_22px_28px_rgba(73,54,75,0.18)]">
        <defs>
          <radialGradient id="furGrad" cx="38%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#D6AD72" />
            <stop offset="55%" stopColor="#D6AD72" />
            <stop offset="100%" stopColor="#641C32" />
          </radialGradient>
          <radialGradient id="creamGrad" cx="45%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F5EBDD" />
          </radialGradient>
          <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EBDD" />
            <stop offset="100%" stopColor="#D6AD72" />
          </linearGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="130" cy="264" rx="72" ry="11" fill="rgba(73,54,75,0.14)" />

        {/* Ears */}
        <circle cx="72" cy="54" r="27" fill="url(#furGrad)" />
        <circle cx="72" cy="54" r="15" fill="url(#creamGrad)" />
        <circle cx="188" cy="54" r="27" fill="url(#furGrad)" />
        <circle cx="188" cy="54" r="15" fill="url(#creamGrad)" />

        {/* Body */}
        <ellipse cx="130" cy="196" rx="64" ry="62" fill="url(#furGrad)" />
        <ellipse cx="130" cy="198" rx="42" ry="44" fill="url(#creamGrad)" />

        {/* Left Paw holding heart board */}
        <ellipse cx="70" cy="184" rx="22" ry="17" transform="rotate(-22 70 184)" fill="url(#furGrad)" />

        {/* Waving Right Arm */}
        <motion.g
          style={{ transformOrigin: '182px 170px' }}
          animate={
            isWaving
              ? { rotate: [0, -28, 12, -24, 0] }
              : { rotate: [0, -10, 0] }
          }
          transition={{
            duration: isWaving ? 1.5 : 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ellipse cx="198" cy="152" rx="20" ry="30" transform="rotate(28 198 152)" fill="url(#furGrad)" />
          <circle cx="208" cy="134" r="12" fill="url(#creamGrad)" />
        </motion.g>

        {/* Feet */}
        <ellipse cx="86" cy="246" rx="25" ry="18" fill="url(#furGrad)" />
        <ellipse cx="86" cy="247" rx="14" ry="10" fill="url(#creamGrad)" />
        <ellipse cx="174" cy="246" rx="25" ry="18" fill="url(#furGrad)" />
        <ellipse cx="174" cy="247" rx="14" ry="10" fill="url(#creamGrad)" />

        {/* Head */}
        <circle cx="130" cy="100" r="62" fill="url(#furGrad)" />

        {/* Rosy Cheeks */}
        <ellipse cx="90" cy="112" rx="11" ry="7" fill="#9E354B" opacity="0.65" />
        <ellipse cx="170" cy="112" rx="11" ry="7" fill="#9E354B" opacity="0.65" />

        {/* Blinking Eyes */}
        {blinking ? (
          <>
            <path d="M98 94 Q105 100 112 94" stroke="#350B18" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <path d="M148 94 Q155 100 162 94" stroke="#350B18" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="105" cy="94" r="7.5" fill="#210711" />
            <circle cx="103" cy="91.5" r="2.6" fill="#FFFFFF" />
            <circle cx="155" cy="94" r="7.5" fill="#210711" />
            <circle cx="153" cy="91.5" r="2.6" fill="#FFFFFF" />
          </>
        )}

        {/* Muzzle, Nose & Cute Smile */}
        <ellipse cx="130" cy="116" rx="25" ry="19" fill="url(#creamGrad)" />
        <ellipse cx="130" cy="109" rx="8.5" ry="6" fill="#350B18" />
        <path
          d="M121 121 Q130 129 139 121"
          stroke="#350B18"
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Velvet Red Bow with Gold Center */}
        <g transform="translate(130, 150)">
          <path d="M0 0 C-22 -16 -32 12 -6 8 Z" fill="#9E354B" stroke="#D6AD72" strokeWidth="1.5" />
          <path d="M0 0 C22 -16 32 12 6 8 Z" fill="#9E354B" stroke="#D6AD72" strokeWidth="1.5" />
          <circle cx="0" cy="4" r="6" fill="#D6AD72" />
        </g>

        {/* Heart-Shaped Board Held in Front */}
        <g transform="translate(86, 174)">
          <path
            d="M44 74 C44 74 4 49 4 23 C4 10 14 2 25 2 C33 2 40 7 44 14 C48 7 55 2 63 2 C74 2 84 10 84 23 C84 49 44 74 44 74 Z"
            fill="url(#boardGrad)"
            stroke="#F5EBDD"
            strokeWidth="3"
          />
          <text
            x="44"
            y="34"
            textAnchor="middle"
            fill="#350B18"
            fontSize="11"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            For Azghai
          </text>
          <text x="44" y="49" textAnchor="middle" fill="#350B18" fontSize="11">
            ❤️
          </text>
        </g>
      </svg>
    </motion.div>
  );
}

export default function TeddyWelcome({ onComplete }) {
  const [showSecondLine, setShowSecondLine] = useState(false);
  const [isJumping, setIsJumping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSecondLine(true), 1150);
    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    if (isJumping) return;
    setIsJumping(true);
    setTimeout(() => {
      onComplete();
    }, 950);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-gradient-to-br from-burgundy via-crimson to-wine px-5 py-8 text-center text-ivory"
    >
      <FloatingAtmosphere theme="dark" density="normal" />

      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <CinematicIntroBanner className="mb-4 h-[120px] w-full sm:h-[145px]" />
        {/* Speech Bubble */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="relative mb-5 rounded-[2rem] border-2 border-gold/55 bg-ivory px-6 py-5 sm:px-8 sm:py-6 shadow-cinematic text-crimson"
        >
          <p className="font-serif text-2xl sm:text-3xl font-semibold text-crimson">
            FINALLY! I&apos;ve been waiting for you, Azghai! 🧸
          </p>

          <AnimatePresence>
            {showSecondLine && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-2.5 font-handwriting text-2xl sm:text-3xl text-burgundy"
              >
                Come on, my favourite human! I have a little world to show you!
              </motion.p>
            )}
          </AnimatePresence>

          {/* Speech Bubble Tail */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-gold/55 bg-ivory"
          />
        </motion.div>

        {/* 3D Teddy Bear with responsive SVG fallback */}
        <div className="relative h-[250px] sm:h-[290px] w-full max-w-[340px] overflow-hidden rounded-[2rem] border border-gold/30 bg-crimson/75 shadow-cinematic">
          <SceneFrame
            id="teddy-welcome-3d"
            load={() => import('../three/scenes/Teddy3D')}
            fallback={<PlushTeddy3D isJumping={isJumping} isWaving={!isJumping} />}
            className="h-full w-full"
            sceneProps={{ isJumping, isWaving: !isJumping }}
          />
        </div>

        {/* Continue Button */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleContinue}
          className="btn-romantic mt-6 px-8 py-3.5 text-base shadow-glow"
        >
          <Sparkles className="h-4 w-4" />
          <span>Let&apos;s Go, Teddy! ❤️</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
