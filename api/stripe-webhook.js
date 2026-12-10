const Stripe = require('stripe');
const { createClient } = require('@supabase/supabase-js');
const { recurringItem } = require('./_lib/plans');
const { sendPurchaseEvent, sendRefundEvent } = require('./_lib/metaConversions');

const supabaseAdmin = (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null;

// Stripe needs the raw, unparsed request body to verify the webhook signature.
module.exports.config = { api: { bodyParser: false } };

function readRawBody(req){
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function upsertSubscription(subscription){
  if(!supabaseAdmin) return;
  const userId = subscription.metadata && subscription.metadata.supabase_user_id;
  if(!userId) return;
  const item = recurringItem(subscription);
  await supabaseAdmin.from('subscriptions').upsert({
    user_id: userId,
    stripe_customer_id: subscription.customer,
    stripe_subscription_id: subscription.id,
    stripe_price_id: item ? item.price.id : null,
    status: subscription.status,
    cancel_at_period_end: subscription.cancel_at_period_end,
    current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  });
}

module.exports = async (req, res) => {
  if(req.method !== 'POST'){
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  if(!process.env.STRIPE_WEBHOOK_SECRET || !process.env.STRIPE_SECRET_KEY){
    console.error('stripe-webhook: Stripe env vars are not configured');
    return res.status(500).end();
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    const rawBody = await readRawBody(req);
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch(err){
    console.error('stripe-webhook: signature verification failed', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch(event.type){
      case 'checkout.session.completed': {
        const session = event.data.object;
        if(session.mode === 'subscription' && session.subscription){
          const subscription = await stripe.subscriptions.retrieve(session.subscription);
          await upsertSubscription(subscription);
        }
        const email = session.customer_email || (session.customer_details && session.customer_details.email);
        if(email && session.amount_total != null){
          // Best-effort - a Meta API hiccup should never fail the webhook
          // itself (Stripe would just retry it and re-run the upsert above).
          try {
            await sendPurchaseEvent({
              email,
              value: session.amount_total / 100,
              currency: session.currency,
              eventId: session.id,
              eventSourceUrl: process.env.SITE_URL || 'https://www.body-muse.com',
              fbp: session.metadata && session.metadata.fbp,
              fbc: session.metadata && session.metadata.fbc,
            });
          } catch(err){
            console.error('stripe-webhook: Meta Conversions API send failed', err);
          }
        }
        break;
      }
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        await upsertSubscription(event.data.object);
        break;
      }
      case 'charge.refunded': {
        const charge = event.data.object;
        const email = charge.billing_details && charge.billing_details.email;
        if(email && charge.amount_refunded){
          try {
            await sendRefundEvent({
              email,
              value: charge.amount_refunded / 100,
              currency: charge.currency,
              eventId: charge.id,
            });
          } catch(err){
            console.error('stripe-webhook: Meta refund event failed', err);
          }
        }
        break;
      }
      default:
        break;
    }
    res.status(200).json({ received: true });
  } catch(err){
    console.error('stripe-webhook: handler error', err);
    res.status(500).json({ error: err.message });
  }
};
