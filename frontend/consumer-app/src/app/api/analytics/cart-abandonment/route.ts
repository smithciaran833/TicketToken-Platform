import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    console.log('Cart Abandonment Event:', {
      sessionId: data.sessionId,
      itemCount: data.items.length,
      totalValue: data.totalValue,
      abandonedAt: new Date(data.abandonedAt).toISOString()
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Cart abandonment tracking error:', error);
    return NextResponse.json(
      { error: 'Failed to track abandonment' },
      { status: 500 }
    );
  }
}
