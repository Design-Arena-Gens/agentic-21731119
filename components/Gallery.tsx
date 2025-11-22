"use client";

import { useMemo, useState } from 'react';
import ImageCard from './ImageCard';
import Lightbox from './Lightbox';
import { images } from '@/data/images';

export type ImageItem = {
  id: string;
  title: string;
  url: string;
  thumbnailUrl?: string;
  tags: string[];
  author?: string;
  source?: string;
};

export default function Gallery() {
  const [query, setQuery] = useState<string>('');
  const [activeTag, setActiveTag] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>(['All']);
    images.forEach((img) => img.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return images.filter((img) => {
      const matchesQuery = !q || img.title.toLowerCase().includes(q) || img.tags.some((t) => t.toLowerCase().includes(q));
      const matchesTag = activeTag === 'All' || img.tags.includes(activeTag);
      return matchesQuery && matchesTag;
    });
  }, [query, activeTag]);

  const openAt = (idx: number) => setCurrentIndex(idx);
  const close = () => setCurrentIndex(null);
  const showPrev = () => setCurrentIndex((i) => (i === null ? i : (i + filtered.length - 1) % filtered.length));
  const showNext = () => setCurrentIndex((i) => (i === null ? i : (i + 1) % filtered.length));

  return (
    <div>
      <div className="controls">
        <div className="search">
          <input
            placeholder="Search by title or tag?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="tags">
          {allTags.map((tag) => (
            <button
              key={tag}
              className={`tag ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {filtered.map((img, idx) => (
          <ImageCard key={img.id} image={img} onOpen={() => openAt(idx)} />)
        )}
      </div>

      {currentIndex !== null && (
        <Lightbox
          image={filtered[currentIndex]}
          onClose={close}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </div>
  );
}
