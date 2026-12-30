import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Heart,
  Gift,
  Award,
  Moon,
  Feather,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Upload,
  Edit3,
  Check,
  Camera,
  Calendar,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SceneFrame from '../three/SceneFrame';
import PhotoFallbackGrid from '../three/PhotoFallbackGrid';
import FinalSurprise from '../components/FinalSurprise';
import { TIMELINE_EVENTS } from '../data/timelineData';
import { BUILTIN_PHOTOS } from '../data/photosData';
import { useLocalStorage } from '../utils/storage';
import { getAllPhotos, savePhoto, optimizeImageFile } from '../utils/db';

const TREATMENT_STYLES = {
  happy: {
    badge: 'Happy Memory',
    badgeClass: 'bg-burgundy/15 text-crimson border border-roseRed/35',
    cardClass: 'glass-card border-gold/35',
    nodeClass: 'from-burgundy to-roseRed text-ivory',
    icon: Heart,
  },
  emotional: {
    badge: 'Emotional Chapter',
    badgeClass: 'bg-crimson/10 text-crimson border border-crimson/25',
    cardClass: 'bg-ivory/90 backdrop-blur-xl border border-gold/35 shadow-glass',
    nodeClass: 'from-crimson to-burgundy text-gold',
    icon: Feather,
  },
  gift: {
    badge: 'Gift Memory',
    badgeClass: 'bg-gold/25 text-crimson border border-gold/50',
    cardClass: 'glass-card border-gold/45',
    nodeClass: 'from-gold to-burgundy text-ivory',
    icon: Gift,
  },
  night: {
    badge: 'Night Memory',
    badgeClass: 'bg-wine text-gold border border-gold/40',
    cardClass: 'glass-dark text-ivory border-gold/35',
    nodeClass: 'from-wine to-burgundy text-gold',
    icon: Moon,
  },
  achievement: {
    badge: 'Milestone Achievement',
    badgeClass: 'bg-gradient-to-r from-gold to-burgundy text-ivory border border-gold/50',
    cardClass:
      'bg-gradient-to-br from-ivory via-ivory to-gold/20 backdrop-blur-xl border-2 border-gold/70 shadow-rosegold',
    nodeClass: 'from-gold via-roseRed to-crimson text-ivory',
    icon: Award,
  },
};

export default function OurStoryPage({ onReplayIntro }) {
  const [customOverrides, setCustomOverrides] = useLocalStorage(
    'azghai_timeline_overrides_v1',
    {}
  );
  const [filter, setFilter] = useState('all');
  const [activeEventId, setActiveEventId] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [timeline3DIndex, setTimeline3DIndex] = useState(0);
  const [showTimeline3D, setShowTimeline3D] = useState(true);

  // Modal editing state
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [dateDraft, setDateDraft] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    getAllPhotos()
      .then(setPhotos)
      .catch(() => {});
  }, []);

  const events = TIMELINE_EVENTS.map((ev) => ({
    ...ev,
    date: customOverrides[ev.id]?.date ?? ev.date,
    personalNote: customOverrides[ev.id]?.personalNote ?? ev.personalNote,
  }));

  const filteredEvents = events.filter((ev) => {
    if (filter === 'all') return true;
    if (filter === 'happy') return ev.type === 'happy' || ev.type === 'night';
    return ev.type === filter;
  });

  const activeIndex = events.findIndex((e) => e.id === activeEventId);
  const activeEvent = activeIndex >= 0 ? events[activeIndex] : null;

  const openModal = (event) => {
    setActiveEventId(event.id);
    setEditingNote(false);
    setNoteDraft(event.personalNote || '');
    setDateDraft(event.date || '');
    if (event.type === 'achievement') {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#F5EBDD', '#9E354B', '#D6AD72', '#350B18'],
      });
    }
  };

  const saveModalCustomization = () => {
    if (!activeEvent) return;
    setCustomOverrides((prev) => ({
      ...prev,
      [activeEvent.id]: {
        date: activeEvent.isEditableDate ? dateDraft.trim() || activeEvent.date : activeEvent.date,
        personalNote: noteDraft.trim(),
      },
    }));
    setEditingNote(false);
  };

  const handleUploadForEvent = async (fileList) => {
    if (!activeEvent || !fileList?.length) return;
    setUploadingPhoto(true);
    try {
      const added = [];
      for (const file of Array.from(fileList)) {
        const dataUrl = await optimizeImageFile(file);
        const record = {
          id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          dataUrl,
          caption: activeEvent.photoSlotLabel || activeEvent.title,
          date: activeEvent.date,
          year: activeEvent.year,
          category: activeEvent.categoryTag || 'Special Days',
          eventId: activeEvent.id,
          tilt: (Math.random() * 3 - 1.5).toFixed(1),
          createdAt: Date.now() + added.length,
        };
        await savePhoto(record);
        added.push(record);
      }
      setPhotos((prev) => [...added, ...prev]);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const allPhotos = [...photos, ...BUILTIN_PHOTOS.filter((b) => !photos.some((p) => p.id === b.id))];

  const getEventPhotos = (event) =>
    allPhotos.filter(
      (p) =>
        p.eventId === event.id ||
        (event.giftSlug && p.giftSlug === event.giftSlug)
    );

  const celebrateAchievement = (e) => {
    e?.stopPropagation();
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#F5EBDD', '#9E354B', '#D6AD72', '#F5EBDD', '#350B18'],
    });
  };

  const loadTimeline3D = () => import('../three/scenes/Timeline3D');
  const timeline3DEvents = events.slice(0, 10).map((ev) => ({
    ...ev,
    photo: getEventPhotos(ev)[0]?.dataUrl || allPhotos[0]?.dataUrl,
  }));
  const activeTimeline3D = timeline3DEvents[timeline3DIndex] || timeline3DEvents[0];

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <PageHeader
        kicker="Interactive Timeline"
        title="From a Java Lab to a Lifetime"
        subtitle="Every real chapter between November 8, 2024 and now — the joy, the honest struggles, the gifts, and your proudest milestones. Click any moment to open its full memory."
      />

      {showTimeline3D && activeTimeline3D && (
        <section className="relative mb-12 overflow-hidden rounded-[2rem] border border-gold/30 bg-navy bg-cinematic-mesh shadow-cinematic">
          <div className="relative h-[360px] sm:h-[440px]">
            <SceneFrame
              id="cinematic-timeline"
              load={loadTimeline3D}
              fallback={
                <div className="p-6">
                  <PhotoFallbackGrid
                    photos={timeline3DEvents.map((ev, i) => ({ id: ev.id, dataUrl: ev.photo, caption: ev.title, date: ev.date }))}
                  />
                </div>
              }
              className="absolute inset-0"
              sceneProps={{
                events: timeline3DEvents,
                activeIndex: timeline3DIndex,
                onSelectIndex: setTimeline3DIndex,
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/35" />
            <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              <Sparkles className="h-3 w-3" />
              <span>3D Memory Timeline</span>
            </div>
            <div className="absolute right-4 bottom-4 left-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-lg rounded-2xl border border-gold/30 bg-navy/80 px-4 py-3 backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold/90">{activeTimeline3D.date}</p>
                <p className="font-handwriting text-2xl text-gold">{activeTimeline3D.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-warmcream/75">{activeTimeline3D.summary}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous chapter"
                  onClick={() => setTimeline3DIndex((i) => (i - 1 + timeline3DEvents.length) % timeline3DEvents.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-navy/80 text-gold hover:bg-gold hover:text-navy"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="rounded-full border border-gold/30 bg-navy/75 px-3 py-1.5 text-xs text-warmcream/80">
                  {timeline3DIndex + 1} / {timeline3DEvents.length}
                </span>
                <button
                  type="button"
                  aria-label="Next chapter"
                  onClick={() => setTimeline3DIndex((i) => (i + 1) % timeline3DEvents.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-navy/80 text-gold hover:bg-gold hover:text-navy"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowTimeline3D(false)}
            className="absolute top-4 right-4 z-10 rounded-full border border-gold/40 bg-navy/70 px-3 py-1.5 text-[11px] text-warmcream/80 hover:bg-navy"
          >
            Switch to Editorial View
          </button>
        </section>
      )}
      {!showTimeline3D && (
        <div className="mb-8 text-center">
          <button
            type="button"
            onClick={() => setShowTimeline3D(true)}
            className="btn-soft text-xs"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Open 3D Memory Timeline
          </button>
        </div>
      )}

      {/* Filter Pills */}
      <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
        {[
          { id: 'all', label: `All Chapters (${events.length})` },
          { id: 'happy', label: 'Happy Memories' },
          { id: 'emotional', label: 'Emotional Chapters' },
          { id: 'gift', label: 'Gifts' },
          { id: 'achievement', label: 'Achievements' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
              filter === tab.id
                ? 'bg-plum text-cream shadow-sm'
                : 'glass-card text-plum/80 hover:bg-blush/60'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Glowing Vertical Timeline */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-gold/30 via-gold to-burgundy/60 shadow-[0_0_16px_rgba(214,173,114,0.6)]"
        />

        <div className="space-y-9">
          {filteredEvents.map((event, idx) => {
            const style = TREATMENT_STYLES[event.type] || TREATMENT_STYLES.happy;
            const Icon = style.icon;
            const isLeft = idx % 2 === 0;
            const isNight = event.type === 'night';
            const relatedPhotos = getEventPhotos(event);

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col md:flex-row items-start ${
                  isLeft ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline Glowing Node */}
                <button
                  type="button"
                  onClick={() => openModal(event)}
                  aria-label={`Open memory: ${event.title}`}
                  className={`absolute left-5 md:left-1/2 top-6 z-10 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${style.nodeClass} shadow-glow transition-transform hover:scale-110`}
                >
                  <Icon className="h-4 w-4" />
                </button>

                {/* Timeline Card */}
                <div
                  className={`ml-14 md:ml-0 w-[calc(100%-3.5rem)] md:w-[46%] ${
                    isLeft ? 'md:mr-auto md:pr-4' : 'md:ml-auto md:pl-4'
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openModal(event)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openModal(event);
                      }
                    }}
                    className={`group cursor-pointer rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow ${style.cardClass} ${
                      event.highlight ? 'ring-2 ring-rosegold/55' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${style.badgeClass}`}
                      >
                        <Icon className="h-3 w-3" />
                        {style.badge}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isNight ? 'text-blush/80' : 'text-plum/60'
                        }`}
                      >
                        {event.date}
                      </span>
                    </div>

                    <h2
                      className={`mt-3 font-serif text-2xl sm:text-3xl font-semibold ${
                        isNight ? 'text-cream' : 'text-plum'
                      }`}
                    >
                      {event.title}
                    </h2>

                    {event.quote && (
                      <p
                        className={`mt-2 font-serif text-xl italic ${
                          event.highlight ? 'text-rosegold font-semibold' : 'text-rose'
                        }`}
                      >
                        {event.quote}
                      </p>
                    )}

                    <p
                      className={`mt-3 text-sm sm:text-base leading-relaxed ${
                        isNight ? 'text-blush/85' : 'text-plum/80'
                      }`}
                    >
                      {event.summary}
                    </p>

                    {/* Special Achievement Celebration Banner for Insight Global */}
                    {event.type === 'achievement' && (
                      <div className="mt-4 rounded-2xl border border-rosegold/35 bg-white/80 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rosegold">
                              Insight Global • Career Milestone
                            </p>
                            <p className="mt-1 font-handwriting text-xl text-plum">
                              Proud beyond words, Azghai!
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={celebrateAchievement}
                            className="btn-romantic py-2 px-4 text-xs"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            Celebrate
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Photo Preview Strip if attached */}
                    {relatedPhotos.length > 0 ? (
                      <div className="mt-4 flex items-center gap-2.5">
                        <div className="flex -space-x-2">
                          {relatedPhotos.slice(0, 3).map((rp) => (
                            <img
                              key={rp.id}
                              src={rp.dataUrl}
                              alt={rp.caption}
                              className="h-10 w-10 rounded-xl object-cover border-2 border-white shadow-sm"
                            />
                          ))}
                        </div>
                        <span className={`text-xs ${isNight ? 'text-blush/80' : 'text-plum/70'}`}>
                          {relatedPhotos.length} photo(s) — click to view
                        </span>
                      </div>
                    ) : event.photoSlotLabel ? (
                      <div className="mt-4 flex items-center gap-2 text-xs">
                        <Camera
                          className={`h-3.5 w-3.5 ${
                            isNight ? 'text-blush' : 'text-rosegold'
                          }`}
                        />
                        <span className={isNight ? 'text-blush/80' : 'text-plum/70'}>
                          {`${event.photoSlotLabel} — click to add photo`}
                        </span>
                      </div>
                    ) : null}

                    <div
                      className={`mt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] ${
                        isNight ? 'text-blush' : 'text-rosegold'
                      }`}
                    >
                      <span>Open Full Memory</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Full-Screen Memory Modal */}
      <AnimatePresence>
        {activeEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEventId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/75 backdrop-blur-md p-4 overflow-y-auto"
          >
            <motion.div
              key={activeEvent.id}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-8 w-full max-w-3xl rounded-[2.25rem] border border-rose/30 bg-cream p-6 sm:p-10 shadow-2xl text-plum"
            >
              {/* Modal Top Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-plum/10 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-rosegold">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{activeEvent.date}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx = (activeIndex - 1 + events.length) % events.length;
                      openModal(events[prevIdx]);
                    }}
                    aria-label="Previous memory"
                    className="rounded-full p-2 bg-white border border-plum/10 hover:bg-blush/50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (activeIndex + 1) % events.length;
                      openModal(events[nextIdx]);
                    }}
                    aria-label="Next memory"
                    className="rounded-full p-2 bg-white border border-plum/10 hover:bg-blush/50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveEventId(null)}
                    aria-label="Close memory modal"
                    className="rounded-full p-2 bg-blush/70 text-plum hover:bg-blush"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h2 className="mt-5 font-serif text-3xl sm:text-5xl font-semibold text-plum">
                {activeEvent.title}
              </h2>

              {activeEvent.quote && (
                <blockquote className="mt-4 border-l-4 border-rosegold pl-4 font-serif text-2xl italic text-rosegold">
                  {activeEvent.quote}
                </blockquote>
              )}

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-plum/85">
                {activeEvent.summary}
              </p>

              {/* Personal Note (Editable) */}
              <div className="mt-6 rounded-2xl border border-rose/25 bg-white/75 p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rose">
                    Personal Note
                  </span>
                  {!editingNote ? (
                    <button
                      type="button"
                      onClick={() => {
                        setNoteDraft(activeEvent.personalNote || '');
                        setDateDraft(activeEvent.date || '');
                        setEditingNote(true);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-plum/70 hover:text-plum"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      {activeEvent.isEditableDate ? 'Edit Date & Note' : 'Edit Note'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={saveModalCustomization}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save
                    </button>
                  )}
                </div>

                {editingNote ? (
                  <div className="space-y-3">
                    {activeEvent.isEditableDate && (
                      <input
                        type="text"
                        value={dateDraft}
                        onChange={(e) => setDateDraft(e.target.value)}
                        placeholder="Confirm date (e.g., March 12, 2026)"
                        className="w-full rounded-xl border border-rose/30 bg-white px-3 py-2 text-xs"
                      />
                    )}
                    <textarea
                      rows={3}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      className="w-full rounded-xl border border-rose/30 bg-white p-3 text-sm"
                    />
                  </div>
                ) : (
                  <p className="font-handwriting text-2xl text-plum/90">
                    {activeEvent.personalNote}
                  </p>
                )}
              </div>

              {/* Related Photos Section */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="font-serif text-xl font-semibold text-plum">
                    Related Photographs
                  </h3>
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        handleUploadForEvent(e.target.files);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      disabled={uploadingPhoto}
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-soft py-1.5 px-4 text-xs"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingPhoto ? 'Saving...' : 'Attach Photo to This Memory'}
                    </button>
                  </div>
                </div>

                {getEventPhotos(activeEvent).length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-rose/35 bg-white/50 p-6 text-center text-xs text-plum/70">
                    {activeEvent.photoSlotLabel
                      ? `Dedicated photo frame ready for "${activeEvent.photoSlotLabel}". Upload your real photograph above.`
                      : 'No photographs attached to this chapter yet — upload one anytime above.'}
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {getEventPhotos(activeEvent).map((photo) => (
                      <div
                        key={photo.id}
                        className="rounded-2xl bg-white p-2.5 shadow-sm border border-blush"
                      >
                        <img
                          src={photo.dataUrl}
                          alt={photo.caption}
                          className="h-44 w-full rounded-xl object-cover"
                        />
                        <p className="mt-2 font-handwriting text-lg text-plum px-1">
                          {photo.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Surprise Section */}
      <FinalSurprise onReplayIntro={onReplayIntro} />
    </div>
  );
}
