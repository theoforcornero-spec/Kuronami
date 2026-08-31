export interface Comic {
  title: string;
  image: string;
  desc?: string;
  type?: string;
  endpoint: string;
}

export interface ComicInfo {
  thumbnail: string;
  title: string;
  type: string;
  author: string;
  status: string;
  rating: string;
  genre: string[];
  chapter_list: Chapter[];
}

export interface Chapter {
  name: string;
  endpoint: string;
}

export interface ChapterDetail {
  title: string;
  image: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  code: number;
}

export type ViewType = 'home' | 'detail' | 'reader' | 'search';

export interface AppState {
  view: ViewType;
  comicEndpoint: string | null;
  chapterEndpoint: string | null;
  searchQuery: string;
  activeFilter: string;
}
