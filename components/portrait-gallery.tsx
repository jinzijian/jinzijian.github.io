'use client';

import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { useRef, useState } from 'react';
import './portrait-gallery.css';

const photos = [
  { src: '/portrait-2026.jpg', caption: 'Mirror portrait', alt: 'Zijian Jin in a blue shirt taking a mirror photo' },
  { src: '/photos/studio-portrait.jpg', caption: 'Studio portrait', alt: 'Zijian Jin in a black shirt against a white backdrop' },
  { src: '/photos/car-portrait.jpg', caption: 'In the car', alt: 'Zijian Jin in a green shirt sitting beside a car window' },
];

export function PortraitGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const photo = photos[selected];

  function move(direction: number) {
    setSelected(current => (current + direction + photos.length) % photos.length);
  }

  return (
    <>
      <a className="portrait-gallery" href={photos[0].src} ref={trigger}
        aria-label="Open photo gallery of Zijian Jin" aria-haspopup="dialog"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setSelected(0);
          setOpen(true);
          dialog.current.showModal();
        }}>
        <img className="portrait" src={photos[0].src} alt="Zijian Jin" width={650} height={1280} fetchPriority="high" />
        <span className="portrait-gallery-label" aria-hidden="true"><Images size={15} /> <span>Photos</span></span>
      </a>
      <dialog className="portrait-viewer" ref={dialog} aria-labelledby="portrait-gallery-title"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <div className="portrait-viewer-panel">
          <div className="portrait-viewer-head">
            <h2 id="portrait-gallery-title">Photos</h2>
            <button type="button" className="portrait-viewer-close" aria-label="Close photo gallery" onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          {open && <>
            <figure className="portrait-viewer-figure">
              <div className="portrait-viewer-stage"
                onTouchStart={event => {
                  const touch = event.touches[0];
                  touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
                }}
                onTouchCancel={() => { touchStart.current = null; }}
                onTouchEnd={event => {
                  if (!touchStart.current) return;
                  const touch = event.changedTouches[0];
                  const dx = touch.clientX - touchStart.current.x;
                  const dy = touch.clientY - touchStart.current.y;
                  touchStart.current = null;
                  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx > 0 ? -1 : 1);
                }}>
                <img key={photo.src} src={photo.src} alt={photo.alt} className={selected === 0 ? 'mirror-photo' : undefined} />
                <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft size={20} /></button>
                <button type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight size={20} /></button>
              </div>
              <figcaption aria-live="polite" aria-atomic="true">
                <span>{photo.caption}</span> <span>{selected + 1} / {photos.length}</span>
              </figcaption>
            </figure>
            <div className="portrait-viewer-thumbs" role="group" aria-label="Choose a photo">
              {photos.map((item, index) => (
                <button key={item.src} type="button" aria-label={item.caption} aria-pressed={selected === index} onClick={() => setSelected(index)}>
                  <img src={item.src} alt="" width={54} height={54} loading="lazy" />
                </button>
              ))}
            </div>
          </>}
        </div>
      </dialog>
    </>
  );
}
