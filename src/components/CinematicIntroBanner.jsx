import React from 'react';
import SceneFrame from '../three/SceneFrame';
import PhotoFallbackGrid from '../three/PhotoFallbackGrid';
import { PHOTO_CATALOG } from '../data/photoCatalog';

const EMBLEM_PHOTOS = PHOTO_CATALOG.slice(0, 3);

export default function CinematicIntroBanner({ className = 'mb-5 h-[160px] w-full sm:h-[190px]' }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-gold/40 bg-navy bg-cinematic-mesh shadow-cinematic ${className}`}>
      <SceneFrame
        id="cinematic-emblem"
        load={() => import('../three/scenes/GoldenEmblem')}
        fallback={
          <div className="p-4">
            <PhotoFallbackGrid photos={EMBLEM_PHOTOS} />
          </div>
        }
        className="absolute inset-0"
        sceneProps={{ photos: EMBLEM_PHOTOS }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-navy/20" />
    </div>
  );
}
