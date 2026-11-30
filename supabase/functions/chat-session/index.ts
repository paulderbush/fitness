// Supabase Edge Function: chat-session
//
// Called by chat.js on load, for a signed-in visitor only, to resolve the
// one chat session their account always uses - so their history (and
// Telegram topic) follows them across devices/browsers instead of each
// browser's own localStorage-generated session_id starting a disconnected
// conversation. Deployed with verify_jwt=false since it does its own check
// (a missing/invalid token is just a 401, not a hard requirement of the
// platform's JWT verification).
//
// Expects POST { session_id: string|null }  (the device's current local id, if any)
// Returns  200 { session_id }
//          401 { error }  if not signed in
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { getAuthedUser, resolveUserSession } from "../_shared/resolve-chat-session.ts";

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

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const user = await getAuthedUser(supabase, req);
  if (!user) {
    return json({ error: "Not authenticated" }, 401);
  }

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    // no body is fine - treat as no local session_id
  }
  const localSessionId = typeof body.session_id === "string" ? body.session_id : null;

  const sessionId = await resolveUserSession(supabase, user.id, localSessionId);
  return json({ session_id: sessionId });
});
