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

// Finds the Supabase user for this email, paging through every user rather
// than relying on an admin-API email filter (whether one is supported isn't
// guaranteed across GoTrue versions, and a false-positive match here would
// attach a paying customer's subscription to a stranger's account).
async function findExistingUserIdByEmail(email){
  const target = email.toLowerCase();
  for(let page = 1; ; page += 1){
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 1000 });
    if(error) throw error;
    const match = data.users.find((u) => u.email && u.email.toLowerCase() === target);
    if(match) return match.id;
    if(data.users.length < 1000) return null;
  }
}

// Used when a checkout didn't originate from our own site's signup flow (so
// there's no Supabase account yet) - e.g. a Stripe Payment Link used
// directly in an ad, where Stripe itself collects the email on its own
// checkout page. Finds the existing account for a repeat customer, or
// creates one and emails them an invite to set a password (same
// "finish setting up your account" step as the on-site signup flow).
async function findOrCreateUserByEmail(email){
  const existingId = await findExistingUserIdByEmail(email);
  if(existingId) return { userId: existingId, isNew: false };

  const { data, error } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
    redirectTo: `${process.env.SITE_URL || 'https://www.body-muse.com'}/account.html`,
    data: { password_set: false },
  });
  if(error) throw error;
  return { userId: data.user.id, isNew: true };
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
        const email = session.customer_email || (session.customer_details && session.customer_details.email);
        if(session.mode === 'subscription' && session.subscription){
          const subscription = await stripe.subscriptions.retrieve(session.subscription);
          if(!subscription.metadata || !subscription.metadata.supabase_user_id){
            // No account yet - this checkout didn't come from our own
            // site's signup flow (e.g. a Stripe Payment Link used directly
            // in an ad). Resolve or create one from the email Stripe itself
            // collected, and persist it on the subscription so later
            // renewal/cancellation events can still find the right user.
            if(email && supabaseAdmin){
              try {
                const { userId } = await findOrCreateUserByEmail(email);
                await stripe.subscriptions.update(subscription.id, {
                  metadata: { ...subscription.metadata, supabase_user_id: userId },
                });
                subscription.metadata = { ...subscription.metadata, supabase_user_id: userId };
              } catch(err){
                console.error('stripe-webhook: could not resolve/create account for', email, err);
              }
            }
          }
          await upsertSubscription(subscription);
        }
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
