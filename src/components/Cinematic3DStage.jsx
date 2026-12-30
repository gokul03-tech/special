import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Sparkles } from 'lucide-react';
import SceneFrame from '../three/SceneFrame';
import PhotoFallbackGrid from '../three/PhotoFallbackGrid';
import { selectPhotosByStyle, DISPLAY_STYLES } from '../data/photoCatalog';

const SCENE_LOADERS = {
  universe: () => import('../three/scenes/HeroUniverse'),
  carousel: () => import('../three/scenes/RotatingGallery'),
  scrapbook: () => import('../three/scenes/Scrapbook3D'),
  objects: () => import('../three/scenes/MemoryObjects'),
};

export default function Cinematic3DStage({
  styleId = 'universe',
  photos = [],
  height = 'h-[460px] sm:h-[540px]',
  showCaption = true,
  onPhotoClick,
  compact = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const curated = useMemo(() => selectPhotosByStyle(photos, styleId, 12), [photos, styleId]);
  const current = curated[selectedId ? curated.findIndex((p) => p.id === selectedId) : activeIndex] || curated[0];
  const styleLabel = DISPLAY_STYLES.find((s) => s.id === styleId)?.label || 'Cinematic 3D';

  const handleSelectPhoto = (photo) => {
    setSelectedId(photo?.id || null);
    if (photo) setActiveIndex(curated.findIndex((p) => p.id === photo.id));
    if (onPhotoClick) onPhotoClick(photo);
  };

  if (!curated.length) return null;

  const fallback = (
    <div className="rounded-3xl bg-navy/90 bg-cinematic-mesh p-6 sm:p-8">
      <PhotoFallbackGrid photos={curated} />
    </div>
  );

  const sceneProps = {
    photos: curated,
    activeIndex,
    onSelectIndex: (i) => {
      setActiveIndex(i);
      setSelectedId(null);
    },
    onSelectPhoto: handleSelectPhoto,
    selectedId,
  };

  return (
    <div className={`relative overflow-hidden rounded-[2rem] border border-gold/25 bg-navy bg-cinematic-mesh shadow-cinematic ${height}`}>
      <SceneFrame
        id={`cinematic-${styleId}`}
        load={SCENE_LOADERS[styleId] || SCENE_LOADERS.universe}
        fallback={fallback}
        className="absolute inset-0"
        sceneProps={sceneProps}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/35" />

      <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/65 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold backdrop-blur-md">
        <Sparkles className="h-3 w-3" />
        <span>{styleLabel}</span>
      </div>

      {selectedId && (
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          aria-label="Close selected photo"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-navy/70 text-warmcream hover:bg-navy"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {showCaption && current && !compact && (
        <div className="absolute right-4 bottom-4 left-4 z-10 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg rounded-2xl border border-gold/30 bg-navy/75 px-4 py-3 backdrop-blur-md">
            <p className="font-handwriting text-2xl text-gold sm:text-3xl">{current.caption}</p>
            <p className="text-[11px] tracking-wide text-warmcream/75">
              {current.date} {current.category ? `• ${current.category}` : ''}
            </p>
            {current.description && (
              <p className="mt-1 line-clamp-2 text-xs text-warmcream/70">{current.description}</p>
            )}
          </div>

          {(styleId === 'carousel' || styleId === 'scrapbook') && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous memory"
                onClick={() => {
                  setSelectedId(null);
                  setActiveIndex((i) => (i - 1 + curated.length) % curated.length);
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-navy/75 text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="rounded-full border border-gold/30 bg-navy/70 px-3 py-1.5 text-xs text-warmcream/80">
                {activeIndex + 1} / {curated.length}
              </span>
              <button
                type="button"
                aria-label="Next memory"
                onClick={() => {
                  setSelectedId(null);
                  setActiveIndex((i) => (i + 1) % curated.length);
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-navy/75 text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      )}

      {compact && (
        <div className="absolute right-4 bottom-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-navy/75 px-3 py-1.5 text-[11px] text-gold">
          <Maximize2 className="h-3 w-3" />
          <span>{curated.length} Real Photographs</span>
        </div>
      )}
    </div>
  );
}
