'use client';

import { useState, useEffect } from 'react';
import { ComicInfo } from '@/lib/types';
import { fetchComicInfo } from '@/lib/api';
import { ArrowLeft, Star, User, Clock } from 'lucide-react';
import { ChapterListItemSkeleton, DetailSkeleton } from './ComicCardSkeleton';

interface ComicDetailProps {
  endpoint: string;
  onBack: () => void;
  onChapterClick: (chapterEndpoint: string) => void;
}

export default function ComicDetail({ endpoint, onBack, onChapterClick }: ComicDetailProps) {
  const [info, setInfo] = useState<ComicInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadInfo = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchComicInfo(endpoint);
      if (res.success && res.data) {
        setInfo(res.data);
      } else {
        setError('Data komik tidak ditemukan.');
      }
    } catch {
      setError('Gagal memuat detail komik. Pastikan server backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInfo();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [endpoint]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
        <DetailSkeleton />
      </div>
    );
  }

  if (error || !info) {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-purple-400 transition-colors mb-6 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 mb-4 rounded-full bg-zinc-900 flex items-center justify-center">
            <svg className="w-10 h-10 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <p className="text-zinc-400 text-sm mb-4">{error || 'Komik tidak ditemukan.'}</p>
          <button
            onClick={loadInfo}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-all duration-200"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-zinc-400 hover:text-purple-400 transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali
      </button>

      {/* Comic Info Section */}
      <div className="flex flex-col md:flex-row gap-5 sm:gap-6">
        {/* Cover Image */}
        <div className="w-44 sm:w-52 md:w-64 shrink-0">
          <div className="aspect-[3/4] rounded-xl overflow-hidden bg-zinc-900 shadow-2xl shadow-black/50">
            {info.thumbnail && (
              <img
                src={info.thumbnail}
                alt={info.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Text Info */}
        <div className="flex-1 space-y-3">
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {info.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
            {info.type && (
              <span className="px-2.5 py-1 bg-purple-600/20 text-purple-300 text-xs font-bold uppercase tracking-wider rounded-md">
                {info.type}
              </span>
            )}
            {info.author && (
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-zinc-500" /> {info.author}
              </span>
            )}
            {info.status && (
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-zinc-500" /> {info.status}
              </span>
            )}
            {info.rating && (
              <span className="flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-400" /> {info.rating}
              </span>
            )}
          </div>

          {/* Genre Badges */}
          {info.genre && info.genre.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {info.genre.map((g, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-zinc-800 text-zinc-300 text-xs font-medium rounded-full hover:bg-purple-600/20 hover:text-purple-300 transition-colors cursor-default"
                >
                  {g}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chapter List */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-200">
          Daftar Chapter
          <span className="text-zinc-500 text-sm font-normal ml-2">
            ({info.chapter_list?.length || 0} chapter)
          </span>
        </h2>
        <div className="bg-zinc-900/50 rounded-xl overflow-hidden divide-y divide-zinc-800/60 max-h-[60vh] overflow-y-auto custom-scrollbar">
          {info.chapter_list && info.chapter_list.length > 0 ? (
            info.chapter_list.map((ch, i) => (
              <button
                key={`${ch.endpoint}-${i}`}
                onClick={() => onChapterClick(ch.endpoint)}
                className="w-full text-left px-4 py-3.5 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/60 transition-all duration-150 flex items-center justify-between group"
              >
                <span className="truncate group-hover:text-purple-400 transition-colors">
                  {ch.name}
                </span>
                <svg className="w-4 h-4 text-zinc-600 group-hover:text-purple-400 shrink-0 ml-2 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))
          ) : (
            <ChapterListItemSkeleton />
          )}
        </div>
      </div>
    </div>
  );
}