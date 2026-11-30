// Shared by chat-send and chat-session. A signed-in visitor should always
// land in the same chat_messages thread (and Telegram topic) no matter
// which device or browser they're on, instead of each browser's own
// localStorage-generated session_id starting a brand new, disconnected
// conversation.
import type { SupabaseClient, User } from "jsr:@supabase/supabase-js@2";

export async function getAuthedUser(
  supabase: SupabaseClient,
  req: Request,
): Promise<User | null> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return null;
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) return null;
    return data.user;
  } catch (err) {
    console.error("getAuthedUser failed", err);
    return null;
  }
}

// Resolves the one chat_sessions row a signed-in user always uses. If they
// don't have one yet, adopts the device's current (unclaimed) local
// session_id instead of minting a blank new one, so a visitor who already
// chatted before this existed - or from a browser that hasn't synced yet -
// doesn't lose that history the first time this runs for them.
export async function resolveUserSession(
  supabase: SupabaseClient,
  userId: string,
  localSessionId: string | null,
): Promise<string> {
  const { data: existing } = await supabase
    .from("chat_sessions")
    .select("session_id")
    .eq("user_id", userId)
    .maybeSingle();
  if (existing) return existing.session_id;

  if (localSessionId) {
    const { data: localRow } = await supabase
      .from("chat_sessions")
      .select("session_id, user_id")
      .eq("session_id", localSessionId)
      .maybeSingle();
    if (localRow && !localRow.user_id) {
      await supabase
        .from("chat_sessions")
        .update({ user_id: userId })
        .eq("session_id", localSessionId);
      return localSessionId;
    }
  }

  const sessionId = localSessionId || crypto.randomUUID();
  await supabase.from("chat_sessions").upsert({ session_id: sessionId, user_id: userId });
  return sessionId;
}
