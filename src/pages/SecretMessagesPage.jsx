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
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { SECRET_MESSAGE_DATA } from '../data/secretMessageData';
import { useLocalStorage } from '../utils/storage';

export default function SecretMessagesPage() {
  const [secretData, setSecretData] = useLocalStorage(
    'azghai_secret_section_v2',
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

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <PageHeader
        kicker="Secret Message"
        title={secretData.heading}
        subtitle="A quiet envelope kept closed until you tap it. You can also edit this message directly in the page or inside src/data/secretMessageData.js."
      />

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
      <section className="grid gap-5 sm:grid-cols-3">
        {secretData.extraNotes.map((note) => {
          const isRevealed = revealedIds.includes(note.id);
          const isEditing = editingNoteId === note.id;

          return (
            <motion.div
              key={note.id}
              layout
              className="glass-card flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-rosegold">
                    <Sparkles className="h-3.5 w-3.5" />
                    {note.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleNote(note.id)}
                    aria-label={isRevealed ? 'Hide note' : 'Reveal note'}
                    className="rounded-full p-1.5 text-plum/60 hover:bg-blush/60"
                  >
                    {isRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                <div className="mt-4 min-h-[100px]">
                  {isEditing ? (
                    <textarea
                      rows={4}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      className="w-full rounded-xl border border-rose/30 bg-white p-3 text-sm"
                    />
                  ) : isRevealed ? (
                    <motion.p
                      initial={{ opacity: 0, filter: 'blur(5px)' }}
                      animate={{ opacity: 1, filter: 'blur(0px)' }}
                      className="font-handwriting text-2xl leading-relaxed text-plum"
                    >
                      {note.message}
                    </motion.p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleNote(note.id)}
                      className="flex h-24 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-rose/40 bg-blush/35 p-4 text-center hover:bg-blush/55 transition-colors"
                    >
                      <Sparkles className="h-4 w-4 text-rose mb-1" />
                      <span className="text-xs font-medium text-plum/75">{note.teaser}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-plum/10 pt-3">
                <button
                  type="button"
                  onClick={() => toggleNote(note.id)}
                  className="text-xs font-semibold text-rosegold hover:underline"
                >
                  {isRevealed ? 'Hide' : 'Reveal'}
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
                    className="rounded-full p-1.5 text-plum/55 hover:bg-blush/60"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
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
                    className="btn-romantic py-1 px-3 text-xs"
                  >
                    <Check className="h-3 w-3" />
                    Save
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
