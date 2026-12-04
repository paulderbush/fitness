// Shared by create-checkout-session.js, change-plan.js and stripe-webhook.js.
// Single source of truth mapping a plan key to its Stripe Price env var, so
// the three endpoints can never disagree on which price id means what.
const PLAN_PRICE_ENV = {
  monthly: 'STRIPE_PRICE_MONTHLY',
  '6month': 'STRIPE_PRICE_6MONTH',
  annual: 'STRIPE_PRICE_ANNUAL',
};

function priceIdForPlan(plan){
  const envName = PLAN_PRICE_ENV[plan];
  return envName ? (process.env[envName] || null) : null;
}

function planForPriceId(priceId){
  if(!priceId) return null;
  for(const plan of Object.keys(PLAN_PRICE_ENV)){
    if(process.env[PLAN_PRICE_ENV[plan]] === priceId) return plan;
  }
  return null;
}

// A subscription's trial checkout adds a one-time fee alongside the
// recurring price (see create-checkout-session.js) - this picks out the
// recurring item so callers never mistake the trial fee for "the plan".
function recurringItem(subscription){
  const items = (subscription.items && subscription.items.data) || [];
  return items.find((item) => item.price && item.price.type === 'recurring') || items[0] || null;
}

module.exports = { PLAN_PRICE_ENV, priceIdForPlan, planForPriceId, recurringItem };
