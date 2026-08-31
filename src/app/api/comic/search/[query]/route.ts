import { NextResponse } from 'next/server';
import { MOCK_POPULAR, MOCK_NEWEST } from '@/lib/mock-data';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ query: string }> }
) {
  const { query } = await params;

  try {
    const res = await fetch(`http://127.0.0.1:8081/api/comic/search/${encodeURIComponent(query)}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success) return NextResponse.json(data);
    }
  } catch {
    // fallback to mock
  }

  const q = query.toLowerCase();
  const results = [...MOCK_POPULAR, ...MOCK_NEWEST].filter(
    (c) => c.title.toLowerCase().includes(q) || c.desc?.toLowerCase().includes(q)
  );

  return NextResponse.json({
    success: true,
    data: results,
    message: 'Search Comics',
    code: 200,
  });
}
