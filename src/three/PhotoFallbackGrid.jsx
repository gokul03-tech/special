import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function PhotoFallbackGrid({ photos = [], dark = true, className = '' }) {
  const [active, setActive] = useState(null);

  return (
    <div className={className}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.slice(0, 12).map((photo, i) => (
          <button
            key={photo.id || i}
            type="button"
            onClick={() => setActive(photo)}
            style={{ transform: `rotate(${((i % 5) - 2) * 1.4}deg)` }}
            className="group rounded-xl bg-warmcream p-2 pb-6 text-left shadow-cinematic transition-transform duration-500 hover:z-10 hover:scale-105 hover:rotate-0"
          >
            <img
              src={photo.dataUrl}
              alt={photo.caption || 'Memory with Azghai'}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-md object-cover"
            />
            <p className="mt-2 truncate font-handwriting text-lg text-navy">
              {photo.caption || 'Memory'}
            </p>
          </button>
        ))}
      </div>

      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close photo"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-warmcream hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="max-w-3xl rounded-2xl bg-warmcream p-3 shadow-cinematic">
            <img
              src={active.dataUrl}
              alt={active.caption || 'Memory'}
              className="max-h-[72vh] w-full rounded-xl object-contain"
            />
            <div className="px-2 pt-3 pb-1 text-center">
              <p className="font-handwriting text-2xl text-navy">{active.caption}</p>
              {active.date && <p className="text-xs text-navy/60">{active.date}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
