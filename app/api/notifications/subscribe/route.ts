import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const subscription = await request.json();
    
    // In a real application, you would save this subscription to your database
    // await db.subscriptions.create({ ...subscription });
    
    console.log('New subscription received:', subscription);

    return NextResponse.json({ success: true, message: 'Subscription saved' });
  } catch (error) {
    console.error('Subscription save error:', error)
    return NextResponse.json({ success: false, error: 'Failed to save subscription' }, { status: 500 });
  }
}
