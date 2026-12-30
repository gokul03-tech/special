import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Heart,
  Check,
  Eraser,
  Feather,
  Star,
  Flower2,
  Smile,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import FloatingAtmosphere from './FloatingAtmosphere';
import CinematicIntroBanner from './CinematicIntroBanner';

const ARTICLES = [
  {
    code: 'ARTICLE 01 – THE SMILING POLICY',
    body: 'The visitor shall maintain at least one cute smile while exploring this website. Serious faces are temporarily prohibited, except when looking extremely adorable.',
    doodle: 'smile',
  },
  {
    code: 'ARTICLE 02 – THE RIGHT TO BE CHILDISH',
    body: 'The visitor is granted unlimited permission to act silly, make funny faces, talk nonsense, be dramatic and behave like a five-year-old whenever she wishes.',
    doodle: 'teddy',
  },
  {
    code: 'ARTICLE 03 – THE HUGGING CLAUSE',
    body: 'All hugs, cuddles and forehead kisses are considered highly valuable activities. Their importance shall never be underestimated.',
    doodle: 'heart',
  },
  {
    code: 'ARTICLE 04 – THE FOOD PROTECTION ACT',
    body: "The visitor shall never be judged for being hungry, asking for snacks or stealing one little bite from someone else's food. Sharing is strongly encouraged.",
    doodle: 'smile',
  },
  {
    code: 'ARTICLE 05 – THE MOOD SWING REGULATION',
    body: 'Being happy, sleepy, angry, emotional, excited or confused is completely acceptable. No explanation is required for having feelings.',
    doodle: 'flower',
  },
  {
    code: 'ARTICLE 06 – THE COMPLIMENT COMPULSION',
    body: 'The visitor must accept that she is beautiful, special and precious, even on days when she refuses to believe it.',
    doodle: 'star',
  },
  {
    code: 'ARTICLE 07 – THE UNLIMITED ATTENTION POLICY',
    body: 'Random conversations, silly questions, unnecessary updates and completely meaningless talks shall always be considered important matters.',
    doodle: 'heart',
  },
  {
    code: 'ARTICLE 08 – THE NO-EXPIRY LOVE CLAUSE',
    body: 'Kindness, respect, patience and understanding shall remain important in every situation. Both people deserve to feel valued, heard and appreciated.',
    doodle: 'flower',
  },
  {
    code: 'ARTICLE 09 – THE HAPPINESS GUARANTEE',
    body: 'The creator shall make every reasonable effort to bring smiles, create beautiful moments and make ordinary days a little more special.',
    doodle: 'star',
  },
  {
    code: 'ARTICLE 10 – THE FINAL WARNING',
    body: 'Upon accepting this agreement, the visitor may experience unexpected cuteness, excessive smiling, butterflies in the stomach and an uncontrollable desire to explore this little world.',
    doodle: 'teddy',
  },
];

export function normalizeSignatureName(value) {
  return (value || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

export function isValidAgreementState(checkedList, nameValue) {
  const allChecked =
    Array.isArray(checkedList) &&
    checkedList.length === ARTICLES.length &&
    checkedList.every(Boolean);
  const nameMatches = normalizeSignatureName(nameValue) === 'aries nathya';
  return { allChecked, nameMatches, canAccept: allChecked && nameMatches };
}

function CuteDoodle({ kind }) {
  if (kind === 'teddy') {
    return (
      <svg
        viewBox="0 0 36 36"
        className="h-7 w-7 text-[#641C32]"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="4.5" />
        <circle cx="26" cy="10" r="4.5" />
        <circle cx="18" cy="19" r="10.5" />
        <circle cx="14.5" cy="17" r="1.4" fill="#F5EBDD" />
        <circle cx="21.5" cy="17" r="1.4" fill="#F5EBDD" />
        <ellipse cx="18" cy="21" rx="3.4" ry="2.5" fill="#F5EBDD" />
        <circle cx="18" cy="20.2" r="1.1" fill="#350B18" />
      </svg>
    );
  }
  if (kind === 'smile') return <Smile className="h-6 w-6 text-amber-600" />;
  if (kind === 'star') return <Star className="h-6 w-6 text-amber-500 fill-amber-300/70" />;
  if (kind === 'flower') return <Flower2 className="h-6 w-6 text-rose" />;
  return <Heart className="h-6 w-6 text-rose fill-rose/65" />;
}

export default function AgreementPage({ onAccepted }) {
  const [checked, setChecked] = useState(Array(ARTICLES.length).fill(false));
  const [nameInput, setNameInput] = useState('');
  const [stage, setStage] = useState('contract'); // 'contract' | 'stamped' | 'celebration'
  const [hasDrawn, setHasDrawn] = useState(false);

  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);

  const { allChecked, nameMatches, canAccept } = isValidAgreementState(checked, nameInput);
  const showMismatchMessage = nameInput.trim().length > 0 && !nameMatches;

  const toggleArticle = (idx) => {
    setChecked((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = '#350B18';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    isDrawingRef.current = true;
    const pt = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    setHasDrawn(true);
  };

  const moveDraw = (e) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleAccept = (e) => {
    e.preventDefault();
    if (!canAccept || stage !== 'contract') return;

    setStage('stamped');

    setTimeout(() => {
      setStage('celebration');
      containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#F5EBDD', '#9E354B', '#D6AD72', '#D6AD72', '#F5EBDD'],
      });
    }, 1800);

    setTimeout(() => {
      onAccepted();
    }, 5200);
  };

  const isCutePhase = stage === 'celebration';

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className={`fixed inset-0 z-50 overflow-y-auto px-4 py-8 sm:py-12 transition-colors duration-1000 ${
        isCutePhase
          ? 'bg-gradient-to-br from-burgundy via-crimson to-wine'
          : 'bg-crimson bg-cinematic-mesh'
      }`}
    >
      {isCutePhase && <FloatingAtmosphere density="normal" />}

      <div className="relative z-10 mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center">
        <CinematicIntroBanner className="mb-5 h-[150px] w-full sm:h-[180px]" />
        <AnimatePresence mode="wait">
          {(stage === 'contract' || stage === 'stamped') && (
            <motion.form
              key="royal-contract"
              onSubmit={handleAccept}
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, rotate: -1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full rounded-2xl border-2 border-[#D6AD72]/70 bg-[#F5EBDD] p-5 sm:p-10 text-[#350B18] shadow-[0_28px_70px_rgba(74,50,34,0.22)]"
            >
              {/* Inner Gold Royal Double-Border */}
              <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#D6AD72]/45" />

              {/* Hidden Corner Childish Doodles that peek on hover */}
              <motion.div
                whileHover={{ scale: 1.3, rotate: 12 }}
                className="absolute -top-3 -left-3 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-ivory border border-[#D6AD72]/70 shadow-sm cursor-default"
                title="Hidden doodle!"
              >
                <CuteDoodle kind="teddy" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.3, rotate: -12 }}
                className="absolute -top-3 -right-3 hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-ivory border border-[#D6AD72]/70 shadow-sm cursor-default"
                title="Hidden doodle!"
              >
                <CuteDoodle kind="star" />
              </motion.div>

              {/* Document Header */}
              <div className="relative z-10 border-b-2 border-[#D6AD72]/40 pb-6 text-center">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#D6AD72]">
                    <span>OFFICIAL DOCUMENT NO. 001</span>
                    <span className="rounded border border-red-800/50 bg-red-900/10 px-2.5 py-0.5 text-red-900">
                      CLASSIFICATION: TOP SECRET ROMANTIC DOCUMENT
                    </span>
                  </div>

                  <h1 className="mt-5 font-serif text-3xl sm:text-5xl font-bold tracking-wide text-plum uppercase">
                    The 2027 New Year Love Agreement
                  </h1>

                  <p className="mt-3 font-serif text-base sm:text-lg italic text-[#D6AD72]">
                    One new year. One little agreement. Unlimited cuteness.
                  </p>

                  <div className="mt-4 inline-block rounded-xl border border-[#D6AD72]/50 bg-[#F5EBDD] px-5 py-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6AD72]">
                      Issued exclusively to:
                    </p>
                  <p className="mt-0.5 font-serif text-xl sm:text-2xl font-bold tracking-wider text-plum">
                    MISS ARIES NATHYA
                  </p>
                </div>
              </div>

              {/* Articles */}
              <div className="relative z-10 mt-6 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6AD72]">
                    Please initial/check each article below
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setChecked(
                        allChecked
                          ? Array(ARTICLES.length).fill(false)
                          : Array(ARTICLES.length).fill(true)
                      )
                    }
                    className="text-xs font-semibold text-plum underline underline-offset-4 hover:text-rose"
                  >
                    {allChecked ? 'Uncheck all' : 'Check all articles'}
                  </button>
                </div>

                {ARTICLES.map((article, idx) => {
                  const isChecked = checked[idx];
                  return (
                    <motion.label
                      key={article.code}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className={`group relative flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all ${
                        isChecked
                          ? 'border-[#D6AD72] bg-[#F5EBDD]/90 shadow-sm'
                          : 'border-[#D6AD72]/30 bg-white/55 hover:bg-[#F5EBDD]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleArticle(idx)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          isChecked
                            ? 'border-plum bg-plum text-cream'
                            : 'border-[#D6AD72]/50 bg-white'
                        }`}
                      >
                        {isChecked && <Check className="h-3.5 w-3.5" />}
                      </span>

                      <div className="flex-1 pr-8">
                        <h2 className="font-serif text-base sm:text-lg font-bold tracking-wide text-plum">
                          {article.code}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#350B18]">
                          {article.body}
                        </p>
                      </div>

                      {/* Cute hover-revealed doodle */}
                      <div className="absolute right-3 top-3 opacity-35 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-12">
                        <CuteDoodle kind={article.doodle} />
                      </div>
                    </motion.label>
                  );
                })}
              </div>

              {/* Final Declaration */}
              <div className="relative z-10 mt-6 rounded-xl border border-[#D6AD72]/55 bg-[#F5EBDD] p-4 text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6AD72]">
                  Final Declaration
                </p>
                <p className="mt-1.5 font-serif text-sm sm:text-base italic text-plum">
                  &ldquo;By signing this document, you agree to absolutely nothing legally
                  important. You are simply accepting an invitation into a little world made with
                  love.&rdquo;
                </p>
              </div>

              {/* Signature Section */}
              <div className="relative z-10 mt-7 rounded-2xl border-2 border-[#D6AD72]/60 bg-[#F5EBDD] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="royal-signature-input"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-plum"
                  >
                    <Feather className="h-4 w-4 text-[#D6AD72]" />
                    AUTHORIZED VISITOR SIGNATURE
                  </label>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setNameInput('Aries Nathya')}
                      className="rounded-full border border-[#D6AD72]/70 bg-white px-3 py-1 text-[11px] font-semibold text-crimson hover:bg-gold/20"
                    >
                      Fill: Aries Nathya
                    </button>
                    {nameInput && (
                      <button
                        type="button"
                        onClick={() => setNameInput('')}
                        className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#D6AD72] hover:bg-white/80"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-[#D6AD72]/60 bg-[#FFFFFF] px-4 py-2 shadow-inner">
                  <input
                    id="royal-signature-input"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Aries Nathya"
                    autoComplete="off"
                    aria-invalid={showMismatchMessage}
                    aria-label="Authorized visitor signature name"
                    className="w-full bg-transparent px-2 py-1.5 font-handwriting text-3xl text-plum placeholder:text-plum/40 focus:outline-none"
                  />
                  <div className="h-0.5 w-full bg-[#D6AD72]/30 overflow-hidden rounded-full">
                    <motion.div
                      animate={{ width: nameMatches ? '100%' : '0%' }}
                      transition={{ duration: 0.4 }}
                      className="h-full bg-gradient-to-r from-[#D6AD72] via-red-700 to-plum"
                    />
                  </div>
                </div>

                {showMismatchMessage && (
                  <p
                    role="alert"
                    className="mt-2.5 rounded-lg border border-red-700/35 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800"
                  >
                    Oops! This little invitation is specially prepared for Aries Nathya ❤️ — please
                    check the spelling.
                  </p>
                )}
                {nameMatches && (
                  <p className="mt-2.5 text-xs font-semibold text-[#641C32]">
                    Signature verified — you can accept the agreement below ❤️
                  </p>
                )}

                {/* Optional Handwritten Drawing Pad */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#D6AD72] mb-1.5">
                    <span>Optional handwritten signature pad:</span>
                    {hasDrawn && (
                      <button
                        type="button"
                        onClick={clearCanvas}
                        className="inline-flex items-center gap-1 text-plum hover:underline"
                      >
                        <Eraser className="h-3 w-3" />
                        Clear pad
                      </button>
                    )}
                  </div>
                  <canvas
                    ref={canvasRef}
                    width={560}
                    height={100}
                    onMouseDown={startDraw}
                    onMouseMove={moveDraw}
                    onMouseUp={endDraw}
                    onMouseLeave={endDraw}
                    onTouchStart={startDraw}
                    onTouchMove={moveDraw}
                    onTouchEnd={endDraw}
                    aria-label="Optional handwritten signature drawing pad"
                    className="h-24 w-full cursor-crosshair touch-none rounded-xl border border-dashed border-[#D6AD72]/80 bg-[#FFFFFF]"
                  />
                </div>
              </div>

              {/* Prominent Approval Section */}
              <div className="relative z-10 mt-7 rounded-2xl border-2 border-[#D6AD72] bg-gradient-to-br from-[#FFFFFF] via-[#F5EBDD] to-[#F5EBDD] p-5 sm:p-7 shadow-[0_14px_40px_rgba(120,82,42,0.18)]">
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <motion.div
                    animate={
                      stage !== 'contract'
                        ? { scale: [1, 1.08, 1], rotate: [-4, 4, -4] }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={
                      stage !== 'contract'
                        ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.3 }
                    }
                    className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-[#D6AD72] bg-red-800 text-cream shadow-lg ${
                      stage !== 'contract' ? 'ring-4 ring-[#D6AD72]/55' : ''
                    }`}
                  >
                    <ShieldCheck className="h-8 w-8" />
                    <span className="mt-0.5 text-[9px] font-bold uppercase tracking-widest">
                      Approved
                    </span>
                  </motion.div>

                  <div className="flex-1 text-center sm:text-left">
                    <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#D6AD72]">
                      Official Approval Seal
                    </p>
                    <p className="mt-1 font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-red-800">
                      APPROVED BY ARIES NATHYA ❤️
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#350B18]">
                      {stage === 'contract'
                        ? 'Sign above with your name to activate this seal.'
                        : 'Signed and sealed — welcome to the little world made with love.'}
                    </p>
                  </div>
                </div>

                <AnimatePresence>
                  {stage === 'stamped' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                      animate={{ opacity: 1, scale: 1, rotate: -1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 210, damping: 18 }}
                      className="mt-5 rounded-xl border-[3px] border-red-700 bg-white px-4 py-3 text-center shadow-lg"
                    >
                      <p className="font-serif text-xl sm:text-2xl font-extrabold tracking-[0.1em] text-red-700">
                        2027 AGREEMENT OFFICIALLY APPROVED!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D6AD72]/45 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D6AD72] bg-red-800 text-cream shadow-md">
                      <Heart className="h-5 w-5 fill-current" />
                    </div>
                    <div className="text-left text-xs text-[#350B18]">
                      <p className="font-bold uppercase tracking-wider">Royal Seal of Cuteness</p>
                      <p>Valid for unlimited smiles</p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!canAccept}
                    className={`w-full sm:w-auto rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-all ${
                      canAccept
                        ? 'bg-gradient-to-r from-[#9E354B] via-[#D6AD72] to-[#9E354B] text-[#FFFFFF] ring-2 ring-[#D6AD72] shadow-[0_10px_30px_rgba(200,141,132,0.45)] hover:brightness-105 hover:shadow-glow active:scale-[0.98]'
                        : 'cursor-not-allowed bg-[#9E354B]/70 text-[#350B18]/80 opacity-70'
                    }`}
                  >
                    I ACCEPT THESE RIDICULOUS TERMS ❤️
                  </button>
                </div>
              </div>
            </motion.form>
          )}

          {/* Serious-to-Cute Pink & Lavender Celebration Screen */}
          {stage === 'celebration' && (
            <motion.div
              key="cute-celebration"
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl rounded-[2.5rem] border-2 border-[#D6AD72]/80 bg-[#FFFFFF] p-8 sm:p-12 text-center shadow-[0_20px_60px_rgba(73,54,75,0.2)]"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 6, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D6AD72] bg-red-800 text-cream shadow-md"
              >
                <ShieldCheck className="h-8 w-8" />
              </motion.div>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-red-800">
                2027 AGREEMENT OFFICIALLY APPROVED!
              </h2>

              <p className="mt-3 font-serif text-xl sm:text-2xl font-bold text-plum">
                APPROVED BY ARIES NATHYA ❤️
              </p>

              <p className="mt-4 text-base sm:text-lg font-medium text-plum">
                Signed and sealed by Miss Aries Nathya — one more quick surprise awaits!
              </p>

              <p className="mt-3 font-handwriting text-3xl text-rosegold">
                Ready for the final question? ❤️
              </p>

              <button
                type="button"
                onClick={onAccepted}
                className="btn-romantic mt-8 px-8 py-3.5 shadow-glow"
              >
                <span>Continue to Next Surprise</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
