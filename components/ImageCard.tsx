"use client";

import Image from 'next/image';
import type { ImageItem } from './Gallery';

export default function ImageCard({ image, onOpen }: { image: ImageItem; onOpen: () => void }) {
  return (
    <article className="card">
      <button onClick={onOpen} aria-label={`Open ${image.title}`}>
        <div className="imgWrap">
          <Image
            src={image.thumbnailUrl || image.url}
            alt={image.title}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
            priority={false}
          />
        </div>
        <div className="caption">
          <strong>{image.title}</strong>
        </div>
      </button>
    </article>
  );
}
