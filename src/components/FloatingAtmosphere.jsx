import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FloatingAtmosphere({ theme = 'light', density = 'normal' }) {
  const shouldReduceMotion = useReducedMotion();

  const elements = useMemo(() => {
    const count = density === 'sparse' ? 14 : 24;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 7) % 94}%`,
      top: `${(i * 53 + 11) % 90}%`,
      size: 10 + (i % 4) * 5,
      duration: 7 + (i % 6) * 2.2,
      delay: (i % 5) * 0.7,
      kind: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'star',
    }));
  }, [density]);

  const starColor = theme === 'dark' ? 'text-gold/75' : 'text-gold/60';
  const heartColor = theme === 'dark' ? 'text-roseRed/60' : 'text-roseRed/35';
  const petalColor = theme === 'dark' ? 'text-gold/45' : 'text-burgundy/25';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {elements.map((item) => {
        const motionProps = shouldReduceMotion
          ? {}
          : {
              animate:
                item.kind === 'star'
                  ? { opacity: [0.25, 0.85, 0.25], scale: [0.9, 1.15, 0.9] }
                  : {
                      y: [0, -22, 0],
                      x: [0, item.id % 2 === 0 ? 10 : -10, 0],
                      rotate: [0, item.id % 2 === 0 ? 12 : -12, 0],
                    },
              transition: {
                duration: item.duration,
                repeat: Infinity,
                delay: item.delay,
                ease: 'easeInOut',
              },
            };

        return (
          <motion.div
            key={item.id}
            style={{ left: item.left, top: item.top }}
            className="absolute"
            {...motionProps}
          >
            {item.kind === 'heart' && (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill="currentColor"
                className={heartColor}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}

            {item.kind === 'petal' && (
              <svg
                width={item.size + 2}
                height={item.size + 2}
                viewBox="0 0 24 24"
                fill="currentColor"
                className={petalColor}
              >
                <path d="M12 2C8 6.5 6 11 8.5 15.5C10.5 19 14.5 20.5 17 17.5C19.5 14.5 17 7.5 12 2Z" />
              </svg>
            )}

            {item.kind === 'star' && (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill="currentColor"
                className={starColor}
              >
                <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
              </svg>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
