import { BUILTIN_PHOTOS } from './photosData';
import { TIMELINE_EVENTS } from './timelineData';

export const DISPLAY_STYLES = [
  { id: 'polaroid', label: 'Floating Polaroid' },
  { id: 'carousel', label: 'Rotating 3D Gallery' },
  { id: 'scrapbook', label: '3D Scrapbook' },
  { id: 'universe', label: 'Magical Photo Universe' },
  { id: 'object', label: 'Interactive Photo Object' },
];

const EVENT_BY_ID = new Map(TIMELINE_EVENTS.map((event) => [event.id, event]));

export function enrichPhoto(photo, index = 0) {
  const event = EVENT_BY_ID.get(photo.eventId);
  const styles = DISPLAY_STYLES.map((s) => s.id);
  return {
    ...photo,
    caption: photo.caption || 'Sweet memory',
    description: photo.description || event?.summary || event?.personalNote || '',
    category: photo.category || 'Special Days',
    displayStyle: styles.includes(photo.displayStyle)
      ? photo.displayStyle
      : styles[index % styles.length],
  };
}

export const PHOTO_CATALOG = BUILTIN_PHOTOS.map(enrichPhoto);

export function selectPhotosByStyle(photos, styleId, limit = 12) {
  const all = photos.map(enrichPhoto);
  const preferred = all.filter((p) => p.displayStyle === styleId);
  const rest = all.filter((p) => p.displayStyle !== styleId);
  return [...preferred, ...rest].slice(0, limit);
}

export function getPhotoById(photos, id) {
  return photos.find((p) => p.id === id) || PHOTO_CATALOG.find((p) => p.id === id) || null;
}
