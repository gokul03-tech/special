import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  Camera,
  X,
  Trash2,
  Edit3,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  LayoutGrid,
  CalendarDays,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Cinematic3DStage from '../components/Cinematic3DStage';
import { getAllPhotos, savePhoto, deletePhoto, optimizeImageFile } from '../utils/db';
import { BUILTIN_PHOTOS } from '../data/photosData';
import { DISPLAY_STYLES, enrichPhoto } from '../data/photoCatalog';
import { useLocalStorage } from '../utils/storage';

const CATEGORIES = [
  'All',
  'Our First Memories',
  'College Moments',
  'Saree Memories',
  'Coimbatore Trip',
  'Special Days',
];

const CURATED_SLOTS = [
  {
    slotId: 'onam-2025-green-saree',
    title: 'Onam 2025 — The Green Saree',
    year: '2025',
    category: 'Saree Memories',
    hint: 'Add Azghai’s green saree photo from Onam 2025',
  },
  {
    slotId: 'megplay-dec-2025',
    title: 'Megplay — December 2025 Night Event',
    year: '2025',
    category: 'College Moments',
    hint: 'Add photos from the Megplay night college event',
  },
  {
    slotId: 'coimbatore-codissia-2026',
    title: 'CODISSIA Coimbatore — Jan 23, 2026',
    year: '2026',
    category: 'Coimbatore Trip',
    hint: 'Add pictures from our Coimbatore day',
  },
  {
    slotId: 'onam-2026-black-saree',
    title: 'Onam 2026 — The Black Saree',
    year: '2026',
    category: 'Saree Memories',
    hint: 'Add Azghai’s black saree photo from Onam 2026',
  },
];

export default function GalleryPage() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('masonry'); // 'masonry' | 'grouped' | 'cinema'
  const [cinemaStyle, setCinemaStyle] = useState('universe');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [editingPhotoId, setEditingPhotoId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    caption: '',
    date: '',
    year: '2025',
    category: 'Our First Memories',
    description: '',
    displayStyle: 'polaroid',
  });
  const [hiddenBuiltinIds, setHiddenBuiltinIds] = useLocalStorage(
    'azghai_hidden_gallery_photos_v1',
    []
  );

  const fileInputRef = useRef(null);
  const slotInputRef = useRef(null);
  const pendingSlotRef = useRef(null);

  useEffect(() => {
    getAllPhotos()
      .then((list) => {
        setPhotos(list);
        setLoading(false);
      })
      .catch((err) => {
        setErrorMsg(err?.message || 'Could not load saved photos.');
        setLoading(false);
      });
  }, []);

  const visiblePhotos = photos.filter((p) => !hiddenBuiltinIds.includes(p.id));
  const visibleIds = new Set(visiblePhotos.map((p) => p.id));
  const allPhotos = [
    ...visiblePhotos,
    ...BUILTIN_PHOTOS.filter(
      (p) => !hiddenBuiltinIds.includes(p.id) && !visibleIds.has(p.id)
    ),
  ];

  const filteredPhotos =
    selectedCategory === 'All'
      ? allPhotos
      : allPhotos.filter((p) => p.category === selectedCategory);

  const handleFiles = async (fileList, slotMeta = null) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    setUploading(true);
    setErrorMsg('');
    try {
      const added = [];
      for (const file of files) {
        const dataUrl = await optimizeImageFile(file);
        const nowYear = String(new Date().getFullYear());
        const record = {
          id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          dataUrl,
          caption:
            slotMeta?.title ||
            file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
          date: slotMeta?.year ? `${slotMeta.year}` : new Date().toISOString().slice(0, 10),
          year: slotMeta?.year || nowYear,
          category:
            slotMeta?.category ||
            (selectedCategory === 'All' ? 'Special Days' : selectedCategory),
          eventId: slotMeta?.slotId || undefined,
          createdAt: Date.now() + added.length,
        };
        await savePhoto(record);
        added.push(record);
      }
      setPhotos((prev) => [...added.reverse(), ...prev]);
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save one or more photographs.');
    } finally {
      setUploading(false);
      pendingSlotRef.current = null;
    }
  };

  const handleDelete = async (photo, e) => {
    e?.stopPropagation();
    await deletePhoto(photo.id).catch(() => {});
    setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
    if (photo.isBuiltin) {
      setHiddenBuiltinIds((prev) =>
        prev.includes(photo.id) ? prev : [...prev, photo.id]
      );
    }
    if (lightboxPhoto?.id === photo.id) setLightboxPhoto(null);
  };

  const startEdit = (photo, e) => {
    e.stopPropagation();
    setEditingPhotoId(photo.id);
    setEditDraft({
      caption: photo.caption || '',
      date: photo.date || '',
      year: photo.year || (photo.date?.slice(0, 4) || '2025'),
      category: photo.category || 'Special Days',
      description: photo.description || '',
      displayStyle: photo.displayStyle || 'polaroid',
    });
  };

  const saveEdit = async (photo, e) => {
    e.stopPropagation();
    const updated = { ...photo, ...editDraft };
    await savePhoto(updated).catch(() => {});
    setPhotos((prev) => prev.map((p) => (p.id === photo.id ? updated : p)));
    setEditingPhotoId(null);
  };

  // Group photos by Year & Category
  const groupedByYear = filteredPhotos.reduce((acc, p) => {
    const yr = p.year || (p.date?.match(/\b(202[4-9])\b/)?.[1] ?? 'Memories');
    if (!acc[yr]) acc[yr] = [];
    acc[yr].push(p);
    return acc;
  }, {});
  const sortedYears = Object.keys(groupedByYear).sort((a, b) => b.localeCompare(a));

  const lightboxIndex = lightboxPhoto
    ? filteredPhotos.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
      if (e.key === 'ArrowRight' && filteredPhotos.length > 0) {
        setLightboxPhoto(filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length]);
      }
      if (e.key === 'ArrowLeft' && filteredPhotos.length > 0) {
        setLightboxPhoto(
          filteredPhotos[(lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length]
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhoto, lightboxIndex, filteredPhotos]);

  const renderPhotoCard = (photo) => {
    const isEditing = editingPhotoId === photo.id;
    return (
      <motion.article
        key={photo.id}
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        onClick={() => !isEditing && setLightboxPhoto(photo)}
        className="mb-6 break-inside-avoid group cursor-pointer rounded-3xl bg-white p-3.5 pb-5 shadow-envelope border border-blush/70 transition-shadow hover:shadow-glow"
      >
        <div className="relative overflow-hidden rounded-2xl bg-blush/25">
          <img
            src={photo.dataUrl}
            alt={photo.caption || 'Memory with Azghai'}
            loading="lazy"
            className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute top-3 left-3 rounded-full bg-cream/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-plum shadow-sm">
            {photo.category}
          </span>
        </div>

        {isEditing ? (
          <div className="mt-3 space-y-2" onClick={(e) => e.stopPropagation()}>
            <input
              type="text"
              value={editDraft.caption}
              onChange={(e) => setEditDraft({ ...editDraft, caption: e.target.value })}
              placeholder="Write a caption..."
              className="w-full rounded-xl border border-rose/35 px-3 py-1.5 text-sm focus:outline-none"
            />
            <textarea
              rows={2}
              value={editDraft.description}
              onChange={(e) => setEditDraft({ ...editDraft, description: e.target.value })}
              placeholder="Write a short description..."
              className="w-full rounded-xl border border-rose/35 px-3 py-1.5 text-xs focus:outline-none"
            />
            <select
              value={editDraft.displayStyle}
              onChange={(e) => setEditDraft({ ...editDraft, displayStyle: e.target.value })}
              className="w-full rounded-xl border border-rose/35 px-2.5 py-1.5 text-xs focus:outline-none"
            >
              {DISPLAY_STYLES.map((s) => (
                <option key={s.id} value={s.id}>
                  Display style: {s.label}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={editDraft.date}
                onChange={(e) => setEditDraft({ ...editDraft, date: e.target.value })}
                placeholder="Date"
                className="rounded-xl border border-rose/35 px-2.5 py-1.5 text-xs focus:outline-none"
              />
              <select
                value={editDraft.category}
                onChange={(e) => setEditDraft({ ...editDraft, category: e.target.value })}
                className="rounded-xl border border-rose/35 px-2.5 py-1.5 text-xs focus:outline-none"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPhotoId(null)}
                className="btn-soft py-1 px-3 text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => saveEdit(photo, e)}
                className="btn-romantic py-1 px-3 text-xs"
              >
                <Check className="h-3 w-3" />
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-3.5 flex items-start justify-between gap-2 px-1">
            <div>
              <h3 className="font-handwriting text-2xl leading-snug text-plum">
                {photo.caption || 'Sweet memory'}
              </h3>
              <p className="text-xs text-plum/55">{photo.date}</p>
            </div>
            <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={(e) => startEdit(photo, e)}
                aria-label="Edit photo caption"
                className="rounded-full p-1.5 text-plum/70 hover:bg-blush/60"
              >
                <Edit3 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => handleDelete(photo, e)}
                aria-label="Delete photo"
                title="Delete photo"
                className="rounded-full p-1.5 text-plum/55 hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </motion.article>
    );
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <PageHeader
        kicker="Our Scrapbook"
        title="Photo Gallery"
        subtitle="Every real moment captured together — browse by masonry or year, click any photo to view full-screen, or upload more photographs anytime."
      >
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = '';
            }}
          />
          <input
            ref={slotInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              handleFiles(e.target.files, pendingSlotRef.current);
              e.target.value = '';
            }}
          />

          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="btn-romantic"
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            <span>{uploading ? 'Optimizing & Saving…' : 'Upload Photos'}</span>
          </button>

          {hiddenBuiltinIds.length > 0 && (
            <button
              type="button"
              onClick={() => setHiddenBuiltinIds([])}
              className="btn-soft inline-flex items-center gap-1.5"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Restore {hiddenBuiltinIds.length} Deleted Photo{hiddenBuiltinIds.length > 1 ? 's' : ''}</span>
            </button>
          )}

          <div className="inline-flex rounded-full border border-white bg-white/80 p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('masonry')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                viewMode === 'masonry' ? 'bg-plum text-cream' : 'text-plum/75'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Masonry
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grouped')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                viewMode === 'grouped' ? 'bg-plum text-cream' : 'text-plum/75'
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              By Year &amp; Event
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cinema')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                viewMode === 'cinema' ? 'bg-plum text-cream' : 'text-plum/75'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              3D Cinema
            </button>
          </div>
        </div>
      </PageHeader>

      {errorMsg && (
        <div className="mx-auto mb-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-plum text-cream shadow-sm'
                : 'glass-card text-plum/80 hover:bg-blush/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Dedicated Memory Placeholders (shown for unfilled milestone slots) */}
      {(() => {
        const unfilledSlots = CURATED_SLOTS.filter(
          (slot) =>
            (selectedCategory === 'All' || slot.category === selectedCategory) &&
            !allPhotos.some((p) => p.eventId === slot.slotId)
        );
        if (unfilledSlots.length === 0) return null;
        return (
          <section className="mb-12">
            <div className="mb-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-rosegold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Dedicated Event Photo Frames Ready For Your Uploads</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {unfilledSlots.map((slot) => (
                <button
                  key={slot.slotId}
                  type="button"
                  onClick={() => {
                    pendingSlotRef.current = slot;
                    slotInputRef.current?.click();
                  }}
                  className="glass-card group flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-rose/40 p-6 text-center transition-all hover:-translate-y-1 hover:border-rosegold hover:bg-white/80"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blush/80 text-rose group-hover:scale-110 transition-transform">
                    <Camera className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-plum">
                    {slot.title}
                  </h3>
                  <p className="mt-1 text-xs text-plum/65">{slot.hint}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-rosegold">
                    <Upload className="h-3 w-3" />
                    Upload Photo
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })()}

      {/* Main Gallery Area */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 text-plum/70">
          <Loader2 className="h-8 w-8 animate-spin text-rose" />
          <p className="mt-3 text-sm">Loading your memory wall…</p>
        </div>
      ) : filteredPhotos.length === 0 ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          className="glass-card mx-auto max-w-2xl rounded-[2.5rem] border border-rose/30 p-10 text-center"
        >
          <Camera className="mx-auto h-9 w-9 text-rose/80" />
          <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-plum">
            Drag &amp; Drop Real Photographs Here
          </h2>
          <p className="mt-2 text-sm text-plum/75">
            Any photo you upload for {selectedCategory === 'All' ? 'our memories' : selectedCategory}{' '}
            will appear here in a Polaroid masonry layout and stay saved locally.
          </p>
        </div>
      ) : viewMode === 'cinema' ? (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
            {DISPLAY_STYLES.map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => setCinemaStyle(style.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  cinemaStyle === style.id
                    ? 'bg-navy text-gold shadow-sm'
                    : 'border border-gold/40 bg-warmcream text-navy/80 hover:bg-gold/20'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
          <Cinematic3DStage
            key={cinemaStyle}
            styleId={cinemaStyle}
            photos={filteredPhotos.map(enrichPhoto)}
            height="h-[440px] sm:h-[560px]"
          />
        </div>
      ) : viewMode === 'masonry' ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {filteredPhotos.map((photo) => renderPhotoCard(photo))}
        </div>
      ) : (
        <div className="space-y-12">
          {sortedYears.map((yr) => (
            <section key={yr}>
              <div className="mb-5 flex items-center gap-3">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-plum">
                  {yr}
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-rosegold/50 to-transparent" />
              </div>
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
                {groupedByYear[yr].map((photo) => renderPhotoCard(photo))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/90 backdrop-blur-md p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close full-screen viewer"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-cream hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxPhoto(
                      filteredPhotos[
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                      ]
                    );
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-cream hover:bg-white/25"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxPhoto(filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length]);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-cream hover:bg-white/25"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={lightboxPhoto.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-3xl bg-white p-3 sm:p-4 shadow-2xl"
            >
              <img
                src={lightboxPhoto.dataUrl}
                alt={lightboxPhoto.caption}
                className="max-h-[72vh] w-full rounded-2xl object-contain bg-plum/5"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2">
                <div>
                  <p className="font-handwriting text-3xl text-plum">
                    {lightboxPhoto.caption || 'Memory'}
                  </p>
                  <p className="text-xs text-plum/60">
                    {lightboxPhoto.date} • {lightboxPhoto.category}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => handleDelete(lightboxPhoto, e)}
                    aria-label="Delete photo"
                    title="Delete photo"
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                  <span className="text-xs text-plum/50">
                    {lightboxIndex + 1} / {filteredPhotos.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
