import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, PartyPopper, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SceneFrame from '../three/SceneFrame';
import { NEW_YEAR_2027_ISO, getCountdownTo } from '../utils/dates';

function FireworksFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-wine bg-cinematic-mesh p-6 text-ivory">
      <PartyPopper className="h-14 w-14 text-gold" />
      <p className="mt-4 font-serif text-4xl font-bold text-gold">2027</p>
      <p className="mt-1 text-sm text-ivory/80">Champagne Gold Fireworks for Us</p>
    </div>
  );
}

export default function NewYearPage() {
  const [countdown, setCountdown] = useState(() => getCountdownTo(NEW_YEAR_2027_ISO));

  useEffect(() => {
    const id = setInterval(() => setCountdown(getCountdownTo(NEW_YEAR_2027_ISO)), 1000);
    return () => clearInterval(id);
  }, []);

  const launchFireworks = () => {
    confetti({
      particleCount: 120,
      spread: 95,
      origin: { y: 0.55 },
      colors: ['#D6AD72', '#F5EBDD', '#9E354B', '#641C32'],
    });
  };

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <PageHeader
        kicker="New Year 2027"
        title="Stepping Into 2027 Together"
        subtitle="Under a deep crimson night sky lit with champagne-gold fireworks — another year of laughter, patience, and memories."
      />

      {/* Deep Red Night Sky & 3D Fireworks */}
      <section className="relative overflow-hidden rounded-[2.25rem] border border-gold/40 bg-wine shadow-cinematic">
        <div className="relative h-[380px] sm:h-[460px]">
          <SceneFrame
            id="new-year-fireworks-3d"
            load={() => import('../three/scenes/NewYearFireworks3D')}
            fallback={<FireworksFallback />}
            className="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine via-wine/35 to-transparent" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-wine/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Happy New Year</span>
            </motion.div>

            <motion.h2
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 font-serif text-7xl sm:text-9xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-ivory via-gold to-[#9d753c] drop-shadow-[0_10px_30px_rgba(214,173,114,0.35)]"
            >
              2027
            </motion.h2>

            {countdown.isReached ? (
              <p className="mt-3 font-handwriting text-3xl sm:text-4xl text-gold">
                Happy New Year 2027, Azghai! 🥂✨
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-4">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Mins', value: countdown.minutes },
                  { label: 'Secs', value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-2xl border border-gold/40 bg-wine/85 px-3.5 py-2.5 sm:px-5 sm:py-3 backdrop-blur-md"
                  >
                    <p className="font-serif text-2xl sm:text-4xl font-bold text-gold">
                      {String(unit.value).padStart(2, '0')}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-ivory/75">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={launchFireworks}
              className="btn-romantic mt-7 px-7 py-3.5 shadow-glow"
            >
              <PartyPopper className="h-4 w-4 text-gold" />
              Celebrate 2027 ✨
            </button>
          </div>
        </div>
      </section>

      {/* Personal New Year Message */}
      <section className="mx-auto mt-10 max-w-3xl rounded-[2rem] border-2 border-gold/45 bg-ivory p-7 sm:p-10 text-center shadow-envelope text-crimson">
        <Heart className="mx-auto h-7 w-7 fill-roseRed text-roseRed" />
        <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold">
          My Wish For Us in 2027
        </h3>
        <div className="mt-4 space-y-3.5 font-serif text-lg leading-relaxed text-crimson/90">
          <p>
            Whatever 2027 brings — new cities, big dreams, late-night video calls, or tiny
            silly fights — I hope we keep choosing each other with kindness, patience, and a
            little extra laughter.
          </p>
          <p className="font-handwriting text-3xl text-burgundy pt-2">
            Here’s to 2027 with you, Azghai. ❤️🥂
          </p>
        </div>
      </section>
    </div>
  );
}
