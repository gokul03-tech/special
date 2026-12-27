import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookHeart,
  Camera,
  Lock,
  Heart,
  Clock,
  Award,
  ArrowRight,
} from 'lucide-react';
import FinalSurprise from '../components/FinalSurprise';
import { RevealOnScroll, ParallaxDrift } from '../components/MotionPrimitives';
import { formatKolkataClock } from '../utils/dates';

const QUICK_CHAPTERS = [
  { to: '/our-story', title: 'From a Java Lab to a Lifetime', tag: '19 Real Memories', icon: BookHeart },
  { to: '/gallery', title: 'Photo Gallery', tag: 'Masonry & Years', icon: Camera },
  { to: '/secret-messages', title: 'Something I Have Not Told You Yet...', tag: 'Locked Envelope', icon: Lock },
];

export default function HomePage({ onReplayIntro }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative z-10">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:pt-14 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-rosegold/35 bg-white/75 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-plum/80 backdrop-blur-md">
              <Heart className="h-3.5 w-3.5 text-rosegold fill-rose/60" />
              <span>Committed March 12, 2025 • Nov 8 Java Lab → Forever</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl sm:text-6xl lg:text-[4.2rem] font-semibold leading-[1.06] tracking-tight text-plum">
              A World Made Just For You, Azghai.
            </h1>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Link to="/our-story" className="btn-romantic px-7 py-3.5 text-base shadow-glow">
                <span>Read Our Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Hero Portrait Card */}
          <ParallaxDrift offset={16} className="lg:col-span-5">
            <div className="glass-card relative rounded-[2.25rem] p-4 sm:p-5 overflow-hidden shadow-envelope">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[1.6rem] bg-blush/30 border border-white/70">
                <img
                  src="/photos/night-lights-saree.jpg"
                  alt="Azghai under the fairy lights"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 text-xs text-plum/65">
                <span className="font-handwriting text-xl text-plum/90">Azghai ❤️</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-rosegold" />
                  {formatKolkataClock(now)}
                </span>
              </div>
            </div>
          </ParallaxDrift>
        </div>
      </section>

      {/* Story Highlights Preview + Insight Global Tribute */}
      <RevealOnScroll className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="glass-card rounded-[2.25rem] p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-plum/10 pb-5">
            <div>
              <p className="editorial-kicker">Signature Highlights</p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-plum">
                Moments That Shaped Us
              </h2>
            </div>
            <Link to="/our-story" className="btn-soft text-xs">
              Explore All 19 Chapters →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white/75 p-5 border border-white">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-rosegold">
                Nov 8, 2024 → Mar 12, 2025
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-plum">
                Java Lab to Official Commitment
              </h3>
              <p className="mt-2 text-sm text-plum/75">
                Met in the Java lab exam and officially got committed on March 12, 2025 when she
                immediately said yes.
              </p>
            </div>

            <div className="rounded-2xl bg-blush/45 p-5 border border-rose/30">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-rosegold">
                Mar 22, 2025
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-plum">
                “I LOVE YOU.”
              </h3>
              <p className="mt-2 text-sm text-plum/80">
                Her brave, honest phone call acknowledging everything and choosing us with all her
                heart.
              </p>
            </div>

            <div className="rounded-2xl bg-lavender/45 p-5 border border-rosegold/35">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-rosegold">
                <Award className="h-3.5 w-3.5" />
                Nov 27, 2026
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-plum">
                Insight Global
              </h3>
              <p className="mt-2 text-sm text-plum/80">
                Your hard work, dedication, and dreams brought you here. I am so proud of you,
                Azghai.
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Featured Best Photo Spotlight */}
      <RevealOnScroll className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="glass-card rounded-[2.25rem] p-6 sm:p-10 shadow-envelope">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <Link
                to="/gallery"
                className="group block rounded-3xl bg-white p-3 pb-4 shadow-envelope border border-blush/70 transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-blush/20">
                  <img
                    src="/photos/coimbatore-codissia-1.jpg"
                    alt="Us together at CODISSIA Coimbatore"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 font-handwriting text-2xl text-plum px-1">
                  My Favourite Frame of Us ❤️
                </p>
                <p className="text-xs text-plum/55 px-1">January 23, 2026 • Coimbatore</p>
              </Link>
            </div>

            <div className="md:col-span-7 text-center md:text-left">
              <p className="editorial-kicker">Captured Together</p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-plum">
                One Picture, A Hundred Memories
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-plum/80">
                From campus days and Onam sarees to Megplay fireworks and our Coimbatore trip —
                every single photograph you shared is preserved inside our scrapbook gallery.
              </p>
              <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                <Link to="/gallery" className="btn-romantic text-xs sm:text-sm">
                  <Camera className="h-4 w-4" />
                  Open Full Photo Gallery (29 Photos)
                </Link>
                <Link to="/our-story" className="btn-soft text-xs sm:text-sm">
                  See Timeline Memories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Clean Curated Chapters Directory */}
      <RevealOnScroll className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 text-center">
          <p className="editorial-kicker">Explore</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-plum">
            Pages Inside Your Digital Scrapbook
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_CHAPTERS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="glass-card group flex items-center justify-between gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-glow"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blush to-lavender text-plum">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-rosegold">
                      {item.tag}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-plum group-hover:text-rosegold transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-plum/45 group-hover:translate-x-1 group-hover:text-rosegold transition-all" />
              </Link>
            );
          })}
        </div>
      </RevealOnScroll>

      {/* Final Surprise Section */}
      <FinalSurprise onReplayIntro={onReplayIntro} />
    </div>
  );
}
