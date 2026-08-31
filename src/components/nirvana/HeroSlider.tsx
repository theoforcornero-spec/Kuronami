'use client';

import { useState, useEffect, useCallback } from 'react';
import { Comic } from '@/lib/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSliderProps {
  comics: Comic[];
  onComicClick: (endpoint: string) => void;
}

export default function HeroSlider({ comics, onComicClick }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const safeComics = comics?.slice(0, 5) || [];

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % safeComics.length);
  }, [safeComics.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + safeComics.length) % safeComics.length);
  }, [safeComics.length]);

  useEffect(() => {
    if (safeComics.length <= 1) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, safeComics.length]);

  if (safeComics.length === 0) return null;

  const comic = safeComics[current];

  return (
    <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[440px] rounded-2xl overflow-hidden group">
      {/* Background Image */}
      <div className="absolute inset-0 transition-all duration-700 ease-in-out">
        {safeComics.map((c, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {c.image && (
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-zinc-950/30" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-8 lg:p-12 max-w-2xl">
        {comic.type && (
          <span className="inline-block self-start px-3 py-1 mb-3 bg-purple-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-md">
            {comic.type}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight mb-2 sm:mb-3 line-clamp-2">
          {comic.title}
        </h2>
        {comic.desc && (
          <p className="text-sm sm:text-base text-zinc-300 line-clamp-2 mb-4 hidden sm:block">
            {comic.desc}
          </p>
        )}
        <button
          onClick={() => onComicClick(comic.endpoint)}
          className="self-start px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-purple-600/25 active:scale-95"
        >
          Baca Sekarang
        </button>
      </div>

      {/* Navigation Arrows */}
      {safeComics.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-zinc-950/60 text-white hover:bg-zinc-950/80 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-zinc-950/60 text-white hover:bg-zinc-950/80 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Dots */}
      {safeComics.length > 1 && (
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-8 z-20 flex items-center gap-1.5">
          {safeComics.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-6 h-2 bg-purple-500'
                  : 'w-2 h-2 bg-zinc-500 hover:bg-zinc-400'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
