import { NextResponse } from 'next/server';
import { getPaymentProvider } from '@/lib/payments';

export async function POST(request: Request) {
  try {
    const { reportSlug, reportTitle, price, userEmail } = await request.json();

    const provider = getPaymentProvider();
    
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    
    const session = await provider.createCheckoutSession({
      amount: price,
      currency: 'INR',
      productName: reportTitle,
      productDescription: `Premium Research Report: ${reportTitle}`,
      customerEmail: userEmail,
      successUrl: `${baseUrl}/premium/${reportSlug}?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${baseUrl}/premium/${reportSlug}?canceled=true`,
      metadata: {
        reportSlug,
        type: 'premium_report',
      },
    });

    return NextResponse.json({ 
      success: true, 
      sessionId: session.id,
      checkoutUrl: session.url 
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create checkout session' }, 
      { status: 500 }
    );
  }
}
