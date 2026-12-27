import React from 'react';
import { RotateCcw, Heart, Sparkles } from 'lucide-react';
import { RevealOnScroll } from './MotionPrimitives';

export default function FinalSurprise({ onReplayIntro }) {
  return (
    <RevealOnScroll className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <section className="glass-card relative overflow-hidden rounded-[2.5rem] border border-rosegold/30 p-8 sm:p-12 text-center shadow-envelope">
        <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-blush/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-lavender/50 blur-3xl" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-blush/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-plum">
            <Sparkles className="h-3.5 w-3.5 text-rosegold" />
            <span>Final Note</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold text-plum">
            Our Story Is Still Being Written...
          </h2>

          <div className="mx-auto mt-6 max-w-2xl space-y-4 text-sm sm:text-base leading-relaxed text-plum/85">
            <p>
              We started with a Java lab exam, continued through midnight conversations,
              experienced beautiful memories and difficult chapters, and kept adding pages to our
              story.
            </p>
            <p>
              I don&apos;t know what every chapter ahead will look like, but I am grateful for the
              memories we have created.
            </p>
            <p className="font-medium text-plum">
              Thank you for being part of my story, Azghai.
            </p>
          </div>

          <p className="mt-7 font-handwriting text-2xl sm:text-3xl text-rosegold flex items-center justify-center gap-2">
            <span>To more memories, more smiles and more beautiful chapters. ❤️</span>
          </p>

          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              onReplayIntro?.();
            }}
            className="btn-romantic mt-8 px-7 py-3.5 shadow-glow"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Our Story</span>
            <Heart className="h-4 w-4 fill-rose/60" />
          </button>
        </div>
      </section>
    </RevealOnScroll>
  );
}
