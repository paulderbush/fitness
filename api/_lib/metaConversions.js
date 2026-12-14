const crypto = require('crypto');

// Public pixel ID already embedded in every page's <head> - not a secret.
const PIXEL_ID = '1135900135750058';

// A second pixel (e.g. a second ad agency's own, run in parallel so both
// can be compared on identical data) is entirely optional - it only sends
// anywhere once both its ID and its own Conversions API token are set.
const PIXEL_TARGETS = [
  { pixelId: PIXEL_ID, token: process.env.META_CONVERSIONS_API_TOKEN },
  { pixelId: process.env.META_PIXEL_ID_2, token: process.env.META_CONVERSIONS_API_TOKEN_2 },
].filter((target) => target.pixelId && target.token);

function sha256(value){
  return crypto.createHash('sha256').update(String(value).trim().toLowerCase()).digest('hex');
}

async function postEvent(eventPayload){
  if(PIXEL_TARGETS.length === 0) return;

  const body = { data: [eventPayload] };
  // Set this temporarily (Vercel env var) while verifying in Events Manager's
  // "Test events" tab - it tags the event so it shows up there instantly,
  // instead of only in Overview/Diagnostics with their usual delay. Remove
  // it again afterward so real purchases go through as live events.
  if(process.env.META_TEST_EVENT_CODE){
    body.test_event_code = process.env.META_TEST_EVENT_CODE;
  }

  // Sent to every configured pixel independently - one failing (bad token,
  // rate limit) never blocks or skips sending to the other.
  await Promise.all(PIXEL_TARGETS.map(async ({ pixelId, token }) => {
    try {
      const res = await fetch(
        `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
      );
      if(!res.ok){
        console.error('Meta Conversions API error', pixelId, res.status, await res.text());
      }
    } catch(err){
      console.error('Meta Conversions API request failed', pixelId, err);
    }
  }));
}

// Sends a server-side Purchase event to Meta's Conversions API, as the
// reliable counterpart to the browser Pixel event fired from account.js -
// this one still lands when an ad blocker or Safari's tracking prevention
// drops the browser-side one. Sharing eventId between both lets Meta
// deduplicate them into a single conversion.
async function sendPurchaseEvent({ email, value, currency, eventId, eventSourceUrl, fbp, fbc }){
  const userData = { em: [sha256(email)] };
  if(fbp) userData.fbp = fbp;
  if(fbc) userData.fbc = fbc;

  await postEvent({
    event_name: 'Purchase',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: eventSourceUrl,
    action_source: 'website',
    user_data: userData,
    custom_data: { value, currency },
  });
}

// Sends a custom "Refund" event when Stripe reports a charge was refunded
// (see stripe-webhook.js's charge.refunded handler). Meta has no standard
// event for this - it won't retroactively un-count the original Purchase
// from ad reporting - but it does give Paul a record in Events Manager he
// can build a custom conversion/exclusion audience from if he wants one.
async function sendRefundEvent({ email, value, currency, eventId }){
  await postEvent({
    event_name: 'Refund',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    action_source: 'system_generated',
    user_data: { em: [sha256(email)] },
    custom_data: { value, currency },
  });
}

module.exports = { sendPurchaseEvent, sendRefundEvent };
