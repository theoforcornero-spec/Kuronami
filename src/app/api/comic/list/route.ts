import { NextResponse } from 'next/server';
import { MOCK_MANGA_LIST, MOCK_MANHWA_LIST, MOCK_MANHUA_LIST, MOCK_POPULAR } from '@/lib/mock-data';

const mockMap: Record<string, typeof MOCK_POPULAR> = {
  manga: MOCK_MANGA_LIST,
  manhwa: MOCK_MANHWA_LIST,
  manhua: MOCK_MANHUA_LIST,
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get('filter') || '';

  try {
    const res = await fetch(`http://127.0.0.1:8081/api/comic/list?filter=${filter}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success) return NextResponse.json(data);
    }
  } catch {
    // fallback to mock
  }

  const mockData = mockMap[filter.toLowerCase()] || MOCK_POPULAR;

  return NextResponse.json({
    success: true,
    data: mockData,
    message: 'Get Comic List',
    code: 200,
  });
}
