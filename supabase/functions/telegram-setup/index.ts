// Supabase Edge Function: telegram-setup
//
// One-off admin helper to register (or inspect/remove) the Telegram
// webhook, without the bot token ever passing through anything but
// Telegram's and Supabase's own servers - it's read straight from this
// function's own environment, server-side.
//
// Usage (once TELEGRAM_BOT_TOKEN is set as an Edge Function secret):
//   GET .../telegram-setup?key=<SETUP_KEY>            registers the webhook
//   GET .../telegram-setup?key=<SETUP_KEY>&action=info checks its status
//   GET .../telegram-setup?key=<SETUP_KEY>&action=delete removes it
//
// Must match the WEBHOOK_SECRET in chat-telegram-webhook/index.ts.
const WEBHOOK_SECRET = "a2825dd1d7fdcc5d7b21c1eb1233f540e3845cb6116b587b";
// Guards this endpoint itself - verify_jwt is off (so it's reachable with a
// plain GET), so this is what keeps a random visitor from calling it.
const SETUP_KEY = "af8fbade251d79ffee18483a64a6ea33e556a071cd58accb";

Deno.serve(async (req) => {
  const url = new URL(req.url);
  if (url.searchParams.get("key") !== SETUP_KEY) {
    return new Response(JSON.stringify({ error: "forbidden" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  if (!token) {
    return new Response(JSON.stringify({ error: "TELEGRAM_BOT_TOKEN is not set yet" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const webhookUrl = `${Deno.env.get("SUPABASE_URL")}/functions/v1/chat-telegram-webhook`;
  const action = url.searchParams.get("action") || "set";

  let result: unknown;
  if (action === "info") {
    const res = await fetch(`https://api.telegram.org/bot${token}/getWebhookInfo`);
    result = await res.json();
  } else if (action === "delete") {
    const res = await fetch(`https://api.telegram.org/bot${token}/deleteWebhook`, { method: "POST" });
    result = await res.json();
  } else {
    const res = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: webhookUrl,
        secret_token: WEBHOOK_SECRET,
        allowed_updates: ["message"],
      }),
    });
    result = await res.json();
  }

  return new Response(JSON.stringify(result, null, 2), {
    headers: { "Content-Type": "application/json" },
  });
});
