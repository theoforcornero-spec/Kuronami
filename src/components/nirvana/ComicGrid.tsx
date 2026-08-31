'use client';

import { Comic } from '@/lib/types';
import ComicCard from './ComicCard';
import ComicCardSkeleton, { HeroSkeleton } from './ComicCardSkeleton';
import HeroSlider from './HeroSlider';

interface ComicGridProps {
  title: string;
  comics: Comic[] | null;
  loading: boolean;
  error: string | null;
  isHero?: boolean;
  onComicClick: (endpoint: string) => void;
  onRetry?: () => void;
}

export default function ComicGrid({
  title,
  comics,
  loading,
  error,
  isHero = false,
  onComicClick,
  onRetry,
}: ComicGridProps) {
  if (error) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-200">{title}</h2>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-20 h-20 mb-4 rounded-full bg-zinc-900 flex items-center justify-center">
            <svg className="w-10 h-10 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <p className="text-zinc-400 text-sm mb-4">Gagal memuat data. Periksa koneksi server.</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-purple-600/25 active:scale-95"
            >
              Coba Lagi
            </button>
          )}
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-200">{title}</h2>
        {isHero ? (
          <HeroSkeleton />
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <ComicCardSkeleton key={i} />
            ))}
          </div>
        )}
      </section>
    );
  }

  if (!comics || comics.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-lg sm:text-xl font-bold text-zinc-200">{title}</h2>
      {isHero ? (
        <HeroSlider comics={comics} onComicClick={onComicClick} />
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
          {comics.map((comic, i) => (
            <ComicCard
              key={`${comic.endpoint}-${i}`}
              comic={comic}
              onClick={() => onComicClick(comic.endpoint)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
