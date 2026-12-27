import React from 'react';
import { motion } from 'framer-motion';

export default function PageHeader({ kicker, title, subtitle, dark = false, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      {kicker && (
        <p
          className={`uppercase tracking-[0.26em] text-[11px] font-semibold ${
            dark ? 'text-blush/80' : 'text-plum/65'
          }`}
        >
          {kicker}
        </p>
      )}
      <h1
        className={`mt-3 font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight ${
          dark ? 'text-cream' : 'text-plum'
        }`}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-blush/80' : 'text-plum/75'
          }`}
        >
          {subtitle}
        </p>
      )}
      {children}
    </motion.div>
  );
}
