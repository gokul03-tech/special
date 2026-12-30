import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Edit3,
  Check,
  Sparkles,
  Heart,
  Mail,
  Smile,
  MessagesSquare,
  RotateCcw,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SceneFrame from '../three/SceneFrame';
import PhotoFallbackGrid from '../three/PhotoFallbackGrid';
import { PHOTO_CATALOG } from '../data/photoCatalog';
import {
  SECRET_MESSAGE_DATA,
  SECRET_STORAGE_KEY,
  migrateLegacySecretMessages,
} from '../data/secretMessageData';
import { useLocalStorage } from '../utils/storage';

migrateLegacySecretMessages();

const NOTE_ICONS = {
  'sec-note-1': Mail,
  'sec-note-2': Smile,
  'sec-note-3': MessagesSquare,
};

const GIFT_PHOTOS = [
  { src: '/photos/aries-gift-1.jpeg', alt: 'Aries surprise 1' },
  { src: '/photos/aries-gift-2.jpeg', alt: 'Aries surprise 2' },
];

function GiftSurprise() {
  const [opened, setOpened] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleOpen = () => {
    if (opened || shaking) return;
    setShaking(true);
    setTimeout(() => {
      setShaking(false);
      setOpened(true);
      setBurstKey((k) => k + 1);
    }, 650);
  };

  const handleReplay = () => {
    setOpened(false);
    setShaking(false);
  };

  const burstPieces = Array.from({ length: 18 }).map((_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const distance = 70 + (i % 5) * 22;
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 40,
      rotate: (i % 2 === 0 ? 1 : -1) * (90 + i * 18),
      emoji: ['💗', '✨', '💖', '⭐', '💕', '🌸'][i % 6],
      delay: (i % 6) * 0.02,
      scale: 0.8 + (i % 4) * 0.12,
    };
  });

  return (
    <div className="mt-8 flex flex-col items-center">
      <p className="font-handwriting text-2xl sm:text-[1.8rem] text-plum/90 text-center">
        Hehe... one more surprise for you! 🎁
      </p>

      <div className="relative mt-6 flex w-full max-w-md flex-col items-center">
        <div className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_center,rgba(244,194,212,0.75),rgba(230,217,245,0.35),transparent_72%)] blur-2xl" />
        <motion.span className="pointer-events-none absolute -left-2 top-6 text-rose/70 text-xl" animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2.6, repeat: Infinity }}>❤</motion.span>
        <motion.span className="pointer-events-none absolute right-0 top-10 text-lavender text-2xl" animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }} transition={{ duration: 3.1, repeat: Infinity }}>✦</motion.span>
        <motion.span className="pointer-events-none absolute left-6 -top-2 text-rosegold/70 text-lg" animate={{ y: [0, -8, 0], opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.3 }}>✨</motion.span>
        <motion.span className="pointer-events-none absolute right-8 -top-3 text-rose/60 text-base" animate={{ y: [0, -9, 0] }} transition={{ duration: 2.8, repeat: Infinity, delay: 0.5 }}>💗</motion.span>
        <motion.span className="pointer-events-none absolute -right-1 bottom-24 text-rosegold/70 text-lg" animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2.4, repeat: Infinity }}>✧</motion.span>

        <div className="relative z-0 h-[235px] sm:h-[255px] w-full flex items-end justify-center">
          <motion.div
            className="pointer-events-none flex justify-center"
            initial={false}
            animate={opened ? { y: 0, opacity: 1, scale: 1 } : { y: 120, opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: opened ? 0.25 : 0 }}
          >
            <motion.div
              animate={opened ? { y: [0, -8, 0] } : { y: 0 }}
              transition={opened ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 } : { duration: 0.3 }}
              className="flex items-end gap-2 sm:gap-3"
            >
              {GIFT_PHOTOS.map((photo, i) => (
                <motion.div
                  key={photo.src}
                  animate={opened ? { rotate: i === 0 ? [-4, -2, -4] : [4, 2, 4], y: i === 0 ? [0, -4, 0] : [0, -7, 0] } : { rotate: 0, y: 0 }}
                  transition={opened ? { duration: 4.2 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: 1 + i * 0.15 } : { duration: 0.3 }}
                  className={`rounded-[1rem] bg-[#FFFFFF] p-2 sm:p-2.5 pb-3 shadow-lift border border-white/90 ${i === 1 ? '-mb-2' : ''}`}
                  style={{ width: i === 0 ? 'min(155px, 37vw)' : 'min(140px, 34vw)' }}
                >
                  <div className="overflow-hidden rounded-[0.7rem] bg-blush/20">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="block h-auto w-full object-contain"
                      draggable="false"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="relative z-10 h-[210px] sm:h-[230px] w-full flex items-end justify-center [perspective:1000px]">
          <AnimatePresence>
            {opened && (
              <div key={`burst-${burstKey}`} className="pointer-events-none absolute left-1/2 top-0 z-30">
                {burstPieces.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.2, rotate: 0 }}
                    animate={{ x: p.x, y: p.y, opacity: [0, 1, 0], scale: p.scale, rotate: p.rotate }}
                    transition={{ duration: 1.4, delay: p.delay, ease: 'easeOut' }}
                    className="absolute text-lg sm:text-xl"
                    style={{ marginLeft: -10 }}
                  >
                    {p.emoji}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Open your little surprise"
            className="relative z-10 h-[210px] w-[260px] sm:h-[230px] sm:w-[290px] cursor-pointer outline-none [transform-style:preserve-3d]"
            animate={shaking ? { x: [0, -6, 6, -5, 5, -2, 2, 0], rotate: [0, -2, 2, -2, 2, -1, 1, 0] } : { x: 0, rotate: 0 }}
            transition={{ duration: 0.55 }}
            whileHover={!opened && !shaking ? { scale: 1.02, y: -2 } : {}}
          >
            <AnimatePresence>
              {!opened && (
                <motion.div
                  key="ribbon"
                  initial={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -140, x: 70, rotate: 25, scale: 0.8 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="absolute inset-0 z-30 pointer-events-none"
                >
                  <div className="absolute left-1/2 top-[18px] h-[170px] w-7 -translate-x-1/2 rounded-full bg-gradient-to-b from-rosegold/90 via-rose/70 to-rosegold/90 shadow-soft" />
                  <div className="absolute left-1/2 top-[70px] -translate-x-1/2 -translate-y-1/2">
                    <div className="relative h-16 w-32">
                      <div className="absolute left-1/2 top-1/2 h-10 w-14 -translate-x-[92%] -translate-y-1/2 rounded-full border-[7px] border-rosegold/85 bg-pink-100/50 rotate-[-18deg]" />
                      <div className="absolute left-1/2 top-1/2 h-10 w-14 -translate-y-1/2 rounded-full border-[7px] border-rosegold/85 bg-pink-100/50 rotate-[18deg] -translate-x-[8%]" />
                      <div className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-rose to-rosegold shadow-glow border border-white/70" />
                      <div className="absolute left-1/2 top-[52px] h-10 w-4 -translate-x-[130%] rotate-[18deg] rounded-b-full bg-rosegold/75" />
                      <div className="absolute left-1/2 top-[52px] h-10 w-4 translate-x-[30%] -rotate-[18deg] rounded-b-full bg-rosegold/75" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              className="absolute left-1/2 top-0 z-20 h-[72px] w-[252px] sm:w-[282px] origin-bottom [transform-style:preserve-3d]"
              style={{ marginLeft: '-50%', x: '-0%' }}
              initial={false}
              animate={opened ? { rotateX: -115, y: -55, x: 10 } : { rotateX: 0, y: 0, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute inset-0 left-1/2 w-full -translate-x-1/2 rounded-t-2xl rounded-b-md border border-white/70 bg-gradient-to-b from-[#f7dce8] via-blush to-[#eec7d7] shadow-lift">
                <div className="absolute inset-x-0 top-0 h-3 rounded-t-2xl bg-white/35" />
                <div className="absolute left-1/2 top-0 h-full w-8 -translate-x-1/2 bg-gradient-to-b from-rosegold/80 to-rose/50" />
              </div>
            </motion.div>

            <div className="absolute left-1/2 bottom-0 h-[150px] w-[240px] sm:h-[160px] sm:w-[270px] -translate-x-1/2">
              <div className="absolute inset-0 rounded-b-[1.6rem] rounded-t-md border border-white/70 bg-gradient-to-b from-[#f3d4e4] via-[#efc6d9] to-[#dbaec5] shadow-lift overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-5 bg-black/5" />
                <div className="absolute left-1/2 top-0 h-full w-9 -translate-x-1/2 bg-gradient-to-b from-rosegold/85 via-rose/60 to-rosegold/75" />
                <div className="absolute left-0 top-6 h-full w-3 bg-white/20" />
                <div className="absolute right-0 top-6 h-full w-3 bg-black/5" />
                <div className="absolute inset-x-8 bottom-4 h-8 rounded-full bg-plum/10 blur-md" />
              </div>
              <div className="absolute -bottom-2 left-1/2 h-5 w-[88%] -translate-x-1/2 rounded-full bg-plum/15 blur-md" />
            </div>
          </motion.button>
        </div>

        <AnimatePresence>
          {opened && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-4 text-center font-handwriting text-2xl text-plum"
            >
              Surpriseee! It&apos;s meee! 😂❤️
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-3 text-center font-handwriting text-2xl text-plum">
          Open your little surprise, Azghai! 🥺❤️
        </p>

        <div className="mt-4 h-10">
          {opened && (
            <button type="button" onClick={handleReplay} className="btn-soft py-2 px-4 text-xs">
              <RotateCcw className="h-3.5 w-3.5" />
              Replay surprise
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SecretMessagesPage() {
  const [secretData, setSecretData] = useLocalStorage(
    SECRET_STORAGE_KEY,
    SECRET_MESSAGE_DATA
  );

  // Main locked envelope state
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [editingMain, setEditingMain] = useState(false);
  const [mainDraft, setMainDraft] = useState(secretData.mainMessage);

  // Extra click-to-reveal notes
  const [revealedIds, setRevealedIds] = useState([]);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  const toggleNote = (id) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allNotesOpened = secretData.extraNotes.length > 0 && secretData.extraNotes.every((n) => revealedIds.includes(n.id));

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <PageHeader
        kicker="Secret Message"
        title={secretData.heading}
        subtitle="A quiet envelope kept closed until you tap it. You can also edit this message directly in the page or inside src/data/secretMessageData.js."
      />

      {/* Cinematic 3D Letter Stage */}
      <section className="mx-auto mb-12 max-w-5xl overflow-hidden rounded-[2rem] border border-gold/30 bg-navy bg-cinematic-mesh shadow-cinematic">
        <div className="relative h-[280px] sm:h-[360px]">
          <SceneFrame
            id="cinematic-letter"
            load={() => import('../three/scenes/CinematicLetter')}
            fallback={
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <Sparkles className="h-7 w-7 text-gold" />
                <p className="mt-3 font-serif text-2xl text-warmcream">A letter sealed in gold for Azghai</p>
                <div className="mt-5 w-full max-w-2xl">
                  <PhotoFallbackGrid photos={PHOTO_CATALOG.slice(0, 4)} />
                </div>
              </div>
            }
            className="absolute inset-0"
            sceneProps={{
              opened: envelopeOpen,
              photos: PHOTO_CATALOG.slice(0, 2),
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/30" />
          <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            <Sparkles className="h-3 w-3" />
            <span>Cinematic Letter Presentation</span>
          </div>
        </div>
      </section>

      {/* Primary Locked Envelope */}
      <section className="mx-auto max-w-2xl mb-12">
        <AnimatePresence mode="wait">
          {!envelopeOpen ? (
            <motion.div
              key="locked-envelope"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={() => setEnvelopeOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setEnvelopeOpen(true);
                }
              }}
              aria-label="Open secret envelope"
              className="group relative mx-auto h-64 w-full max-w-md cursor-pointer select-none overflow-hidden rounded-3xl border border-rosegold/40 bg-gradient-to-br from-cream via-blush/75 to-lavender/75 p-6 shadow-envelope transition-transform hover:-translate-y-1.5"
            >
              {/* Top Flap */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-rosegold/30 via-blush to-lavender/70 border-b border-white/70"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 68%)' }}
              />

              {/* Wax Lock Seal */}
              <div className="relative z-10 flex h-full flex-col items-center justify-center pt-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-rosegold to-plum text-cream shadow-glow group-hover:scale-110 transition-transform">
                  <Lock className="h-5 w-5" />
                </div>
                <p className="mt-4 font-serif text-2xl font-semibold text-plum">
                  {secretData.envelopeLabel}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-rosegold font-semibold">
                  {secretData.unlockPrompt}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="revealed-secret"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-[2.25rem] border border-rosegold/35 p-7 sm:p-10 shadow-glow"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-plum/10 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-rosegold">
                  <Unlock className="h-4 w-4" />
                  Unsealed For Azghai
                </span>

                <div className="flex items-center gap-2">
                  {!editingMain ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMainDraft(secretData.mainMessage);
                        setEditingMain(true);
                      }}
                      className="btn-soft py-1.5 px-3 text-xs"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit Message
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSecretData((prev) => ({ ...prev, mainMessage: mainDraft }));
                        setEditingMain(false);
                      }}
                      className="btn-romantic py-1.5 px-3 text-xs"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setEnvelopeOpen(false);
                      setEditingMain(false);
                    }}
                    className="btn-soft py-1.5 px-3 text-xs"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Seal Again
                  </button>
                </div>
              </div>

              {editingMain ? (
                <textarea
                  rows={7}
                  value={mainDraft}
                  onChange={(e) => setMainDraft(e.target.value)}
                  className="mt-5 w-full rounded-2xl border border-rose/30 bg-white p-4 text-sm leading-relaxed text-plum"
                />
              ) : (
                <div className="mt-6">
                  <p className="whitespace-pre-line font-handwriting text-2xl sm:text-[1.75rem] leading-relaxed text-plum">
                    {secretData.mainMessage}
                  </p>
                  <div className="mt-5 flex justify-end">
                    <Heart className="h-6 w-6 text-rose fill-rose/50" />
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Extra Secret Whispers */}
      <section className="grid gap-5 md:grid-cols-3 items-stretch">
        {secretData.extraNotes.map((note) => {
          const isRevealed = revealedIds.includes(note.id);
          const isEditing = editingNoteId === note.id;
          const Icon = NOTE_ICONS[note.id] || Sparkles;

          return (
            <motion.div
              key={note.id}
              layout
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="glass-card flex h-full min-h-[320px] flex-col rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush/80 text-rosegold shadow-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-lg leading-snug text-plum">
                    {note.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleNote(note.id)}
                  aria-label={isRevealed ? 'Hide note' : 'Reveal note'}
                  className="rounded-full p-1.5 text-plum/60 hover:bg-blush/70 transition-colors"
                >
                  {isRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              <div className="mt-5 flex-1">
                {isEditing ? (
                  <textarea
                    rows={6}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    className="h-full min-h-[150px] w-full rounded-2xl border border-rose/30 bg-white/90 p-4 text-sm leading-relaxed text-plum"
                  />
                ) : isRevealed ? (
                  <motion.p
                    initial={{ opacity: 0, filter: 'blur(5px)', y: 6 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                    className="font-handwriting text-[1.7rem] sm:text-[1.85rem] leading-[1.7] text-plum whitespace-pre-line break-words"
                  >
                    {note.message}
                  </motion.p>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleNote(note.id)}
                    className="group flex h-full min-h-[150px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-rose/40 bg-blush/30 p-5 text-center hover:bg-blush/50 transition-colors"
                  >
                    <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-rose shadow-soft group-hover:scale-110 transition-transform">
                      <Heart className="h-4 w-4 fill-rose/40" />
                    </span>
                    <span className="font-handwriting text-xl text-plum/80">{note.teaser}</span>
                    <span className="mt-2 text-[11px] uppercase tracking-[0.16em] text-rosegold/90">Tap to open</span>
                  </button>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-plum/10 pt-4">
                <button
                  type="button"
                  onClick={() => toggleNote(note.id)}
                  className="text-xs font-semibold tracking-wide text-rosegold hover:underline underline-offset-4"
                >
                  {isRevealed ? 'Hide' : 'Open'}
                </button>
                {!isEditing ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNoteId(note.id);
                      setNoteDraft(note.message);
                      if (!isRevealed) toggleNote(note.id);
                    }}
                    aria-label={`Edit ${note.label}`}
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs text-plum/65 hover:bg-blush/60 transition-colors"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSecretData((prev) => ({
                        ...prev,
                        extraNotes: prev.extraNotes.map((n) =>
                          n.id === note.id ? { ...n, message: noteDraft } : n
                        ),
                      }));
                      setEditingNoteId(null);
                    }}
                    className="btn-romantic py-1.5 px-3 text-xs"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Save
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </section>

      <AnimatePresence>
        {allNotesOpened && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-rose/25 bg-white/55 px-5 py-3 shadow-soft backdrop-blur-sm">
              <p className="font-handwriting text-2xl sm:text-[1.75rem] text-plum text-center">
                Okay, enough serious talks now... 😂❤️ Come on, there are still more surprises waiting for you!
              </p>
              <motion.span
                aria-hidden="true"
                className="text-rose text-xl"
                animate={{ scale: [1, 1.25, 1], y: [0, -2, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                ❤
              </motion.span>
            </div>

            <GiftSurprise />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
