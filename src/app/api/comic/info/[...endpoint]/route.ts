import { NextResponse } from 'next/server';
import { MOCK_COMIC_INFO } from '@/lib/mock-data';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ endpoint: string[] }> }
) {
  const { endpoint } = await params;
  const ep = endpoint.join('/');

  try {
    const res = await fetch(`http://127.0.0.1:8081/api/comic/info/${ep}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success) return NextResponse.json(data);
    }
  } catch {
    // fallback to mock
  }

  return NextResponse.json({
    success: true,
    data: { ...MOCK_COMIC_INFO, title: ep.split('/').pop()?.replace(/-/g, ' ') || MOCK_COMIC_INFO.title },
    message: 'Get Comic Info',
    code: 200,
  });
}