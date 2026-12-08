const Stripe = require('stripe');
const { priceIdForPlan } = require('./_lib/plans');

module.exports = async (req, res) => {
  if(req.method !== 'POST'){
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if(!process.env.STRIPE_SECRET_KEY){
    return res.status(500).json({ error: 'Stripe is not configured yet.' });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    const { email, userId, plan, fbp, fbc } = req.body || {};
    if(!email || !userId){
      return res.status(400).json({ error: 'Missing email or userId' });
    }

    const siteUrl = process.env.SITE_URL || `https://${req.headers.host}`;
    const cancel_url = `${siteUrl}/?checkout=cancelled`;
    const metadata = { supabase_user_id: userId };
    if(fbp) metadata.fbp = fbp;
    if(fbc) metadata.fbc = fbc;

    // Builds the success_url with the amount actually charged today, so the
    // Meta Pixel on account.html can fire an accurate Purchase event -
    // {CHECKOUT_SESSION_ID} is a Stripe placeholder it substitutes with the
    // real session id, which also doubles as the Meta event_id so the
    // browser Pixel and the server-side Conversions API event (see
    // stripe-webhook.js) get deduplicated into one conversion.
    function buildSuccessUrl(price){
      const amount = (price.unit_amount / 100).toFixed(2);
      return `${siteUrl}/account.html?checkout=success&email=${encodeURIComponent(email)}&amount=${amount}&currency=${price.currency}&csid={CHECKOUT_SESSION_ID}`;
    }

    let session;
    if(plan && plan !== 'trial'){
      const priceId = priceIdForPlan(plan);
      if(!priceId){
        return res.status(400).json({ error: 'That plan is not available yet.' });
      }
      const price = await stripe.prices.retrieve(priceId);
      session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        customer_email: email,
        client_reference_id: userId,
        line_items: [{ price: priceId, quantity: 1 }],
        subscription_data: { metadata },
        metadata,
        success_url: buildSuccessUrl(price),
        cancel_url,
      });
    } else {
      // One-time €2.99 trial fee + a recurring monthly price, with the
      // recurring price's first charge delayed by the trial period —
      // this is Stripe's standard "paid trial" pattern.
      const trialPrice = await stripe.prices.retrieve(process.env.STRIPE_PRICE_TRIAL_FEE);
      session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        customer_email: email,
        client_reference_id: userId,
        line_items: [
          { price: process.env.STRIPE_PRICE_TRIAL_FEE, quantity: 1 },
          { price: process.env.STRIPE_PRICE_MONTHLY, quantity: 1 },
        ],
        subscription_data: {
          trial_period_days: 10,
          metadata,
        },
        metadata,
        success_url: buildSuccessUrl(trialPrice),
        cancel_url,
      });
    }

    res.status(200).json({ url: session.url });
  } catch(err){
    console.error('create-checkout-session error', err);
    res.status(500).json({ error: err.message || 'Could not start checkout.' });
  }
};
