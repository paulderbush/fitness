// Supabase Edge Function: chat-telegram-webhook
//
// Telegram calls this for every update once registered via
// supabase/functions/telegram-setup. Picks up the operator's replies
// (posted inside a visitor's forum topic in the support group) and writes
// them back into chat_messages as sender: 'agent', which Realtime then
// pushes straight to that visitor's open widget.
//
// Deployed with verify_jwt=false - Telegram has no Supabase JWT to send.
// Protected instead by the secret_token Telegram echoes back on every call
// (see telegram-setup, which registers this same value via setWebhook).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const WEBHOOK_SECRET = "a2825dd1d7fdcc5d7b21c1eb1233f540e3845cb6116b587b";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

const TELEGRAM_CHAT_ID = Deno.env.get("TELEGRAM_CHAT_ID") || "-1005792186468";

Deno.serve(async (req) => {
  // Telegram only ever POSTs; anything else (e.g. a stray browser hit)
  // just gets a quiet 200 so it doesn't look like a broken endpoint.
  if (req.method !== "POST") {
    return new Response("ok", { status: 200 });
  }
  if (req.headers.get("x-telegram-bot-api-secret-token") !== WEBHOOK_SECRET) {
    return new Response("forbidden", { status: 403 });
  }

  let update: Record<string, unknown>;
  try {
    update = await req.json();
  } catch {
    return new Response("ok", { status: 200 });
  }

  const message = update.message as Record<string, unknown> | undefined;
  if (!message) return new Response("ok", { status: 200 });

  const chat = message.chat as Record<string, unknown> | undefined;
  const from = message.from as Record<string, unknown> | undefined;
  const threadId = message.message_thread_id as number | undefined;
  const text = message.text as string | undefined;

  // Only react to real text replies, posted inside a topic, in our group,
  // from a human - never our own bot, which would otherwise echo forever.
  if (
    !text || !threadId || !chat ||
    String(chat.id) !== String(TELEGRAM_CHAT_ID) ||
    from?.is_bot
  ) {
    return new Response("ok", { status: 200 });
  }

  const { data: session, error: lookupError } = await supabase
    .from("chat_sessions")
    .select("session_id")
    .eq("telegram_thread_id", threadId)
    .maybeSingle();

  if (lookupError) console.error("chat_sessions lookup failed", lookupError);
  if (!session) return new Response("ok", { status: 200 });

  const { error: insertError } = await supabase
    .from("chat_messages")
    .insert({ session_id: session.session_id, sender: "agent", text });

  if (insertError) console.error("chat_messages insert (agent) failed", insertError);

  return new Response("ok", { status: 200 });
});
