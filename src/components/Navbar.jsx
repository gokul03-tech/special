import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Menu,
  X,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

export const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/secret-messages', label: 'Secret Messages' },
];

export default function Navbar({ onReplayIntro }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-cream/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose rounded-full pr-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blush to-lavender text-plum shadow-sm border border-white">
            <Heart className="h-4 w-4 fill-rose text-rose" />
          </span>
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
            For Azghai
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-plum text-cream shadow-sm'
                    : 'text-plum/75 hover:bg-blush/60 hover:text-plum'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay opening envelope"
            aria-label="Replay opening envelope"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-plum/15 bg-white/70 px-3 py-1.5 text-xs font-medium text-plum/75 hover:bg-lavender/50 hover:text-plum transition-all"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Intro</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-plum/15 bg-white/80 text-plum hover:bg-blush/60"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden border-t border-white/60 bg-cream/95 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-plum text-cream shadow-sm'
                          : 'bg-white/70 text-plum/80 border border-white hover:bg-blush/50'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
              <div className="mt-3 flex justify-end sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="btn-soft text-xs py-2 px-4"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Opening Envelope
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
