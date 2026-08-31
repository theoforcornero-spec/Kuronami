'use client';

import { Comic } from '@/lib/types';

interface ComicCardProps {
  comic: Comic;
  onClick: () => void;
}

const typeColors: Record<string, string> = {
  manga: 'bg-blue-600/80 text-blue-100',
  manhwa: 'bg-emerald-600/80 text-emerald-100',
  manhua: 'bg-orange-600/80 text-orange-100',
};

export default function ComicCard({ comic, onClick }: ComicCardProps) {
  const typeKey = (comic.type || '').toLowerCase();
  const badgeClass = typeColors[typeKey] || 'bg-purple-600/80 text-purple-100';
  const typeLabel = comic.type || 'Komik';

  return (
    <button
      onClick={onClick}
      className="group text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-xl"
    >
      <div className="relative aspect-[3/4] bg-zinc-900 rounded-xl overflow-hidden">
        {comic.image ? (
          <img
            src={comic.image}
            alt={comic.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
            <span className="text-zinc-600 text-xs">No Cover</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
        {comic.type && (
          <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${badgeClass}`}>
            {typeLabel}
          </span>
        )}
      </div>
      <div className="mt-2.5 px-0.5">
        <h3 className="text-sm font-semibold text-zinc-200 leading-tight line-clamp-2 group-hover:text-purple-400 transition-colors">
          {comic.title}
        </h3>
      </div>
    </button>
  );
}
