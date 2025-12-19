import { NextResponse } from 'next/server';
import { getPaymentProvider, recordPurchase } from '@/lib/payments';

export async function POST(request: Request) {
  try {
    const payload = await request.text();
    const signature = request.headers.get('stripe-signature') || '';

    const provider = getPaymentProvider();
    
    // Verify webhook signature
    const isValid = await provider.verifyWebhook(payload, signature);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const event = JSON.parse(payload);

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        
        // Record the purchase
        if (session.metadata?.type === 'premium_report') {
          await recordPurchase({
            userId: session.customer || session.customer_email,
            contentId: session.metadata.reportSlug,
            paymentId: session.payment_intent,
            amount: session.amount_total / 100,
            currency: session.currency.toUpperCase(),
          });
        }
        break;
      }
      
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        // Handle subscription updates
        const subscription = event.data.object;
        console.log('Subscription event:', subscription.id, subscription.status);
        break;
      }
      
      case 'customer.subscription.deleted': {
        // Handle subscription cancellation
        const subscription = event.data.object;
        console.log('Subscription canceled:', subscription.id);
        break;
      }
      
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' }, 
      { status: 500 }
    );
  }
}
