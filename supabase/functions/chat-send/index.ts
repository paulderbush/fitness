// Supabase Edge Function: chat-send
//
// Receives a visitor's chat message, stores it, and (if a Telegram bot is
// configured) pings the operator. Deployed with verify_jwt=false since
// visitors are never signed in to Supabase Auth - there's no user JWT to
// require.
//
// Expects POST { session_id: string|null, name?: string, text: string }
// Returns  200 { message_id, session_id? }   (session_id only when new)
//          400 { error }  for a missing/oversized message
//          500 { error }  if the insert itself fails
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
}

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

async function notifyTelegram(name: string, sessionId: string, text: string) {
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
  if (!token || !chatId) return; // optional - silently skip if not configured

  const label = name ? `${name} (${sessionId.slice(0, 8)})` : sessionId.slice(0, 8);
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `\u{1F4AC} New live-chat message from ${label}:\n${text}`,
      }),
    });
  } catch (err) {
    // Best-effort only - never fail the visitor's message over this.
    console.error("telegram notify failed", err);
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const text = typeof body.text === "string" ? body.text.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
  const providedSessionId = typeof body.session_id === "string" ? body.session_id : null;

  if (!text) {
    return json({ error: "Message text is required" }, 400);
  }
  if (text.length > 4000) {
    return json({ error: "Message is too long" }, 400);
  }

  const isNewSession = !providedSessionId;
  const sessionId = providedSessionId || crypto.randomUUID();

  const { data, error } = await supabase
    .from("chat_messages")
    .insert({ session_id: sessionId, sender: "visitor", text })
    .select("id")
    .single();

  if (error) {
    console.error("chat_messages insert failed", error);
    return json({ error: error.message }, 500);
  }

  notifyTelegram(name, sessionId, text); // fire-and-forget

  return json({
    message_id: data.id,
    ...(isNewSession ? { session_id: sessionId } : {}),
  });
});
