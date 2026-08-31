import { ApiResponse, Comic, ComicInfo, ChapterDetail } from './types';

export async function fetchPopularComics(page = 1): Promise<ApiResponse<Comic[]>> {
  const res = await fetch(`/api/comic/popular/page/${page}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchNewestComics(page = 1): Promise<ApiResponse<Comic[]>> {
  const res = await fetch(`/api/comic/newest/page/${page}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchComicsByFilter(filter: string): Promise<ApiResponse<Comic[]>> {
  const res = await fetch(`/api/comic/list?filter=${filter}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function searchComics(query: string): Promise<ApiResponse<Comic[]>> {
  const res = await fetch(`/api/comic/search/${encodeURIComponent(query)}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchComicInfo(endpoint: string): Promise<ApiResponse<ComicInfo>> {
  const res = await fetch(`/api/comic/info/${endpoint}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchChapterDetail(endpoint: string): Promise<ApiResponse<ChapterDetail>> {
  const res = await fetch(`/api/comic/chapter/${endpoint}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}