"use client";

import { useEffect } from 'react';
import Image from 'next/image';
import type { ImageItem } from './Gallery';

export default function Lightbox({ image, onClose, onPrev, onNext }: { image: ImageItem; onClose: () => void; onPrev: () => void; onNext: () => void; }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modalContent" onClick={(e) => e.stopPropagation()}>
        <button className="modalClose" onClick={onClose} aria-label="Close">?</button>
        <button className="navBtn navPrev" onClick={onPrev} aria-label="Previous">?</button>
        <button className="navBtn navNext" onClick={onNext} aria-label="Next">?</button>
        <div className="modalImageWrap">
          <Image
            src={image.url}
            alt={image.title}
            fill
            sizes="82vw"
            priority
          />
        </div>
      </div>
    </div>
  );
}
