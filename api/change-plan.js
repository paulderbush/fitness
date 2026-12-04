const Stripe = require('stripe');
const { createClient } = require('@supabase/supabase-js');
const { priceIdForPlan, recurringItem } = require('./_lib/plans');

const supabaseAdmin = (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null;

module.exports = async (req, res) => {
  if(req.method !== 'POST'){
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if(!supabaseAdmin || !process.env.STRIPE_SECRET_KEY){
    return res.status(500).json({ error: 'Service is not configured yet.' });
  }

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if(!token){
    return res.status(401).json({ error: 'Missing session token' });
  }

  const { plan } = req.body || {};
  const priceId = priceIdForPlan(plan);
  if(!priceId){
    return res.status(400).json({ error: 'Unknown plan.' });
  }

  try {
    const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token);
    if(userError || !userData || !userData.user){
      return res.status(401).json({ error: 'Invalid session' });
    }

    const { data: sub, error: subError } = await supabaseAdmin
      .from('subscriptions')
      .select('stripe_subscription_id, stripe_price_id')
      .eq('user_id', userData.user.id)
      .maybeSingle();

    if(subError) throw subError;
    if(!sub || !sub.stripe_subscription_id){
      return res.status(404).json({ error: 'No subscription found for this account.' });
    }
    if(sub.stripe_price_id === priceId){
      return res.status(400).json({ error: 'You are already on this plan.' });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const subscription = await stripe.subscriptions.retrieve(sub.stripe_subscription_id);
    const item = recurringItem(subscription);
    if(!item){
      return res.status(500).json({ error: 'Could not find the subscription item to change.' });
    }

    const updated = await stripe.subscriptions.update(sub.stripe_subscription_id, {
      items: [{ id: item.id, price: priceId }],
      proration_behavior: 'create_prorations',
    });

    const updatedItem = recurringItem(updated);
    await supabaseAdmin.from('subscriptions').update({
      stripe_price_id: updatedItem ? updatedItem.price.id : priceId,
      status: updated.status,
      cancel_at_period_end: updated.cancel_at_period_end,
      current_period_end: new Date(updated.current_period_end * 1000).toISOString(),
      updated_at: new Date().toISOString(),
    }).eq('user_id', userData.user.id);

    res.status(200).json({ ok: true, plan, currentPeriodEnd: updated.current_period_end });
  } catch(err){
    console.error('change-plan error', err);
    res.status(500).json({ error: err.message || 'Could not change plan.' });
  }
};
