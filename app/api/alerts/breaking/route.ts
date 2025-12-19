import { NextResponse } from 'next/server';
import { sendBreakingAlert } from '@/lib/alert-channels';

// This endpoint should be protected (Admin only)
export async function POST(request: Request) {
  try {
    const article = await request.json();
    
    // Validate required fields
    if (!article.title || !article.description || !article.slug || !article.category) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' }, 
        { status: 400 }
      );
    }

    // Send to all configured channels
    await sendBreakingAlert({
      title: article.title,
      description: article.description,
      slug: article.slug,
      category: article.category,
      impact_level: article.impact_level || 'high',
      breaking: article.breaking ?? true,
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Breaking alert dispatched to all channels' 
    });
  } catch (error) {
    console.error('Breaking alert error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send breaking alert' }, 
      { status: 500 }
    );
  }
}
