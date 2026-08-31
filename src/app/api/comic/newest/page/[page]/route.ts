import { NextResponse } from 'next/server';
import { MOCK_NEWEST } from '@/lib/mock-data';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ page: string }> }
) {
  const { page } = await params;
  const pageNum = parseInt(page) || 1;

  try {
    const res = await fetch(`http://127.0.0.1:8081/api/comic/newest/page/${pageNum}`, {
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
    data: MOCK_NEWEST,
    message: 'Get Newest Comics',
    code: 200,
  });
}