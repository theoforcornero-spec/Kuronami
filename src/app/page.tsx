'use client';

import { useState, useEffect, useCallback } from 'react';
import { Comic, ComicInfo } from '@/lib/types';
import { fetchPopularComics, fetchNewestComics, fetchComicsByFilter, searchComics } from '@/lib/api';
import Header from '@/components/nirvana/Header';
import ComicGrid from '@/components/nirvana/ComicGrid';
import ComicDetail from '@/components/nirvana/ComicDetail';
import ChapterReader from '@/components/nirvana/ChapterReader';

export default function HomePage() {
  // Navigation State
  const [view, setView] = useState<'home' | 'detail' | 'reader'>('home');
  const [comicEndpoint, setComicEndpoint] = useState<string | null>(null);
  const [chapterEndpoint, setChapterEndpoint] = useState<string | null>(null);
  const [chapterList, setChapterList] = useState<ComicInfo['chapter_list'] | null>(null);

  // Home State
  const [activeFilter, setActiveFilter] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchMode, setIsSearchMode] = useState(false);

  // Popular Comics
  const [popularComics, setPopularComics] = useState<Comic[] | null>(null);
  const [popularLoading, setPopularLoading] = useState(true);
  const [popularError, setPopularError] = useState<string | null>(null);

  // Newest Comics
  const [newestComics, setNewestComics] = useState<Comic[] | null>(null);
  const [newestLoading, setNewestLoading] = useState(true);
  const [newestError, setNewestError] = useState<string | null>(null);

  // Filtered Comics (Manga/Manhwa/Manhua)
  const [filteredComics, setFilteredComics] = useState<Comic[] | null>(null);
  const [filteredLoading, setFilteredLoading] = useState(false);
  const [filteredError, setFilteredError] = useState<string | null>(null);

  // Search Results
  const [searchResults, setSearchResults] = useState<Comic[] | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Load Popular
  const loadPopular = useCallback(async () => {
    setPopularLoading(true);
    setPopularError(null);
    try {
      const res = await fetchPopularComics(1);
      if (res.success && res.data) {
        setPopularComics(res.data);
      } else {
        setPopularError('Gagal memuat komik populer.');
      }
    } catch {
      setPopularError('Server backend tidak tersedia. Pastikan komikku-api berjalan di port 8081.');
    } finally {
      setPopularLoading(false);
    }
  }, []);

  // Load Newest
  const loadNewest = useCallback(async () => {
    setNewestLoading(true);
    setNewestError(null);
    try {
      const res = await fetchNewestComics(1);
      if (res.success && res.data) {
        setNewestComics(res.data);
      } else {
        setNewestError('Gagal memuat komik terbaru.');
      }
    } catch {
      setNewestError('Server backend tidak tersedia.');
    } finally {
      setNewestLoading(false);
    }
  }, []);

  // Load Filtered
  const loadFiltered = useCallback(async (filter: string) => {
    if (filter === 'popular') {
      setFilteredComics(null);
      return;
    }
    setFilteredLoading(true);
    setFilteredError(null);
    try {
      const res = await fetchComicsByFilter(filter);
      if (res.success && res.data) {
        setFilteredComics(res.data);
      } else {
        setFilteredError('Gagal memuat daftar komik.');
      }
    } catch {
      setFilteredError('Server backend tidak tersedia.');
    } finally {
      setFilteredLoading(false);
    }
  }, []);

  // Initial Load
  useEffect(() => {
    loadPopular();
    loadNewest();
  }, [loadPopular, loadNewest]);

  // Load filtered when filter changes
  useEffect(() => {
    if (activeFilter !== 'popular') {
      loadFiltered(activeFilter);
    }
  }, [activeFilter, loadFiltered]);

  // Handle Filter Change
  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setIsSearchMode(false);
    setSearchQuery('');
    setSearchResults(null);
    setView('home');
  };

  // Handle Search
  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim().length === 0) {
      setIsSearchMode(false);
      setSearchResults(null);
      return;
    }
    setIsSearchMode(true);
    setSearchLoading(true);
    setSearchError(null);
    try {
      const res = await searchComics(query);
      if (res.success && res.data) {
        setSearchResults(res.data);
      } else {
        setSearchError('Tidak ditemukan hasil untuk pencarian ini.');
      }
    } catch {
      setSearchError('Gagal melakukan pencarian.');
    } finally {
      setSearchLoading(false);
    }
  };

  // Handle Logo Click (Go Home)
  const handleLogoClick = () => {
    setView('home');
    setActiveFilter('popular');
    setIsSearchMode(false);
    setSearchQuery('');
    setSearchResults(null);
    setComicEndpoint(null);
    setChapterEndpoint(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Comic Click (Go to Detail)
  const handleComicClick = (endpoint: string) => {
    setComicEndpoint(endpoint);
    setView('detail');
  };

  // Handle Back from Detail
  const handleBackFromDetail = () => {
    setView('home');
    setComicEndpoint(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Chapter Click (Go to Reader)
  const handleChapterClick = (chEndpoint: string) => {
    setChapterEndpoint(chEndpoint);
    setView('reader');
  };

  // Handle Back from Reader
  const handleBackFromReader = () => {
    setView('detail');
    setChapterEndpoint(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      {/* Header - Always Visible */}
      <Header
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onLogoClick={handleLogoClick}
      />

      {/* Main Content */}
      <main className="flex-1">
        {view === 'home' && (
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-8 sm:space-y-10">
            {/* Search Results */}
            {isSearchMode ? (
              <ComicGrid
                title={`Hasil Pencarian: "${searchQuery}"`}
                comics={searchResults}
                loading={searchLoading}
                error={searchError}
                onComicClick={handleComicClick}
                onRetry={() => handleSearch(searchQuery)}
              />
            ) : activeFilter !== 'popular' ? (
              /* Filtered View (Manga/Manhwa/Manhua) */
              <ComicGrid
                title={`${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)}`}
                comics={filteredComics}
                loading={filteredLoading}
                error={filteredError}
                onComicClick={handleComicClick}
                onRetry={() => loadFiltered(activeFilter)}
              />
            ) : (
              /* Default Homepage */
              <>
                <ComicGrid
                  title="Komik Populer"
                  comics={popularComics}
                  loading={popularLoading}
                  error={popularError}
                  isHero
                  onComicClick={handleComicClick}
                  onRetry={loadPopular}
                />
                <ComicGrid
                  title="Update Terbaru"
                  comics={newestComics}
                  loading={newestLoading}
                  error={newestError}
                  onComicClick={handleComicClick}
                  onRetry={loadNewest}
                />
              </>
            )}
          </div>
        )}

        {view === 'detail' && comicEndpoint && (
          <ComicDetail
            endpoint={comicEndpoint}
            onBack={handleBackFromDetail}
            onChapterClick={handleChapterClick}
          />
        )}

        {view === 'reader' && chapterEndpoint && (
          <ChapterReader
            chapterEndpoint={chapterEndpoint}
            onBack={handleBackFromReader}
            onBackToDetail={handleBackFromDetail}
          />
        )}
      </main>

      {/* Footer */}
      {view === 'home' && (
        <footer className="mt-auto border-t border-zinc-800/40 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 text-center">
            <p className="text-sm font-black bg-gradient-to-r from-purple-500 to-red-500 bg-clip-text text-transparent">
              NirvanaComics
            </p>
            <p className="text-xs text-zinc-600 mt-1">
              Baca komik favorit kamu di sini. Data disediakan oleh komiku.id
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
