'use client';

import { useState, useEffect, useRef } from 'react';
import { fetchChapterDetail } from '@/lib/api';
import { ChapterDetail as ChapterDetailType, Chapter } from '@/lib/types';
import { ArrowLeft, List, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

interface ChapterReaderProps {
  chapterEndpoint: string;
  onBack: () => void;
  onBackToDetail: () => void;
}

export default function ChapterReader({ chapterEndpoint, onBack, onBackToDetail }: ChapterReaderProps) {
  const [chapter, setChapter] = useState<ChapterDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [prevChapter, setPrevChapter] = useState<Chapter | null>(null);
  const [nextChapter, setNextChapter] = useState<Chapter | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);

  const loadChapter = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchChapterDetail(chapterEndpoint);
      if (res.success && res.data) {
        setChapter(res.data);
      } else {
        setError('Chapter tidak ditemukan.');
      }
    } catch {
      setError('Gagal memuat chapter. Pastikan server backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChapter();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapterEndpoint]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShowNav(currentY < lastScrollY.current || currentY < 200);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateChapter = (direction: 'prev' | 'next') => {
    const chapters: Chapter[] = (window as unknown as Record<string, Chapter[]>).__chapterList || [];
    const idx = chapters.findIndex((c) => c.endpoint === chapterEndpoint);
    if (direction === 'prev' && idx > 0) {
      const target = chapters[idx - 1];
      if (target) onBack();
    }
    if (direction === 'next' && idx < chapters.length - 1) {
      const target = chapters[idx + 1];
      if (target) onBack();
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
        <p className="text-zinc-400 text-sm">Memuat chapter...</p>
      </div>
    );
  }

  if (error || !chapter) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <div className="w-20 h-20 mb-2 rounded-full bg-zinc-900 flex items-center justify-center">
          <svg className="w-10 h-10 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </div>
        <p className="text-zinc-400 text-sm mb-2">{error || 'Chapter tidak ditemukan.'}</p>
        <button
          onClick={loadChapter}
          className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-all duration-200"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="chapter-reader">
      {/* Chapter Title Bar */}
      <div
        className={`sticky top-14 sm:top-16 z-40 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/60 transition-transform duration-300 ${showNav ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center gap-3">
          <button
            onClick={onBackToDetail}
            className="p-1.5 text-zinc-400 hover:text-purple-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-sm sm:text-base font-bold text-zinc-200 truncate flex-1">
            {chapter.title}
          </h1>
        </div>
      </div>

      {/* Comic Images - Continuous Vertical Scroll */}
      <div className="flex flex-col items-center bg-zinc-950">
        {chapter.image && chapter.image.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Page ${i + 1}`}
            loading="lazy"
            className="w-full max-w-2xl h-auto block"
            style={{ display: 'block' }}
          />
        ))}
        {(!chapter.image || chapter.image.length === 0) && (
          <p className="text-zinc-500 py-20 text-center">Tidak ada gambar tersedia.</p>
        )}
      </div>

      {/* Bottom Navigation */}
      <div
        ref={navRef}
        className={`sticky bottom-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800/60 transition-transform duration-300 ${showNav ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2">
          <button
            onClick={() => navigateChapter('prev')}
            disabled={!prevChapter}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-200 text-xs sm:text-sm font-semibold rounded-xl transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>
          <button
            onClick={onBackToDetail}
            className="flex items-center gap-1.5 px-4 sm:px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-lg shadow-purple-600/20"
          >
            <List className="w-4 h-4" />
            Daftar Isi
          </button>
          <button
            onClick={() => navigateChapter('next')}
            disabled={!nextChapter}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-200 text-xs sm:text-sm font-semibold rounded-xl transition-all"
          >
            <span className="hidden sm:inline">Selanjutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}