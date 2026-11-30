// Supabase Edge Function: chat-send
//
// Receives a visitor's chat message, stores it, and (if a Telegram bot is
// configured) relays it into a per-visitor forum topic in the operator's
// Telegram group, named after the visitor when they're signed in. Deployed
// with verify_jwt=false - the Authorization header, when present, is only
// used to look up that name, never required.
//
// Expects POST { session_id: string|null, text: string }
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

// The group ID the client shared when setting this up. Overridable via an
// env var in case the group ever changes without a redeploy.
const TELEGRAM_CHAT_ID = Deno.env.get("TELEGRAM_CHAT_ID") || "-1005792186468";

async function telegramApi(method: string, payload: Record<string, unknown>) {
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  if (!token) return null;
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!data || !data.ok) {
      console.error(`telegram ${method} failed`, data);
      return null;
    }
    return data.result;
  } catch (err) {
    console.error(`telegram ${method} request failed`, err);
    return null;
  }
}

// A signed-in visitor's name (from program-guard.js's auth session), used to
// label their Telegram topic instead of a bare session id. Verified against
// Supabase Auth itself (not just trusted from the request body) so a topic
// title can't be spoofed by passing an arbitrary name.
async function getVisitorName(req: Request): Promise<string | null> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return null;
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) return null;
    const meta = data.user.user_metadata as Record<string, unknown> | undefined;
    const name = typeof meta?.name === "string" ? meta.name.trim() : "";
    return (name || data.user.email || "").slice(0, 60) || null;
  } catch (err) {
    console.error("getVisitorName failed", err);
    return null;
  }
}

// Gets (or lazily creates) this session's Telegram forum topic, then posts
// the visitor's message into it. Best-effort throughout: the message is
// already safely in chat_messages regardless of whether any of this
// succeeds, so failures here are logged and swallowed, never thrown.
async function relayToTelegram(sessionId: string, text: string, visitorName: string | null) {
  if (!Deno.env.get("TELEGRAM_BOT_TOKEN")) return;

  const { data: existing } = await supabase
    .from("chat_sessions")
    .select("telegram_thread_id")
    .eq("session_id", sessionId)
    .maybeSingle();

  let threadId: number | null = existing?.telegram_thread_id ?? null;

  if (!threadId) {
    const topic = await telegramApi("createForumTopic", {
      chat_id: TELEGRAM_CHAT_ID,
      name: visitorName || `Visitor ${sessionId.slice(0, 8)}`,
    });
    threadId = topic?.message_thread_id ?? null;
    await supabase
      .from("chat_sessions")
      .upsert({ session_id: sessionId, telegram_thread_id: threadId });
  }

  const messagePayload: Record<string, unknown> = { chat_id: TELEGRAM_CHAT_ID, text };
  if (threadId) messagePayload.message_thread_id = threadId;
  await telegramApi("sendMessage", messagePayload);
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

  const visitorName = await getVisitorName(req);
  await relayToTelegram(sessionId, text, visitorName);

  return json({
    message_id: data.id,
    ...(isNewSession ? { session_id: sessionId } : {}),
  });
});
