import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let client = null;

export function getSupabase() {
  if (!url || !anonKey) {
    throw new Error(
      "Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. Configúralos en .env.local"
    );
  }
  if (!client) {
    client = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return client;
}

/** Comprueba si el proyecto de Supabase responde antes de redirigir o pedir datos. */
export async function checkSupabaseReachable() {
  if (!url || !anonKey) return { ok: false, reason: "missing-config" };
  try {
    const res = await fetch(`${String(url).replace(/\/$/, "")}/auth/v1/health`, {
      method: "GET",
      headers: { apikey: anonKey },
    });
    return { ok: res.status > 0 && res.status < 500, status: res.status };
  } catch {
    return { ok: false, reason: "unreachable" };
  }
}
