// مِداد: the only place that talks to Claude. The API key stays here as a Supabase secret, never in the app.
// Deploy: Supabase → Edge Functions → Deploy a new function → name "midad-ai" → paste this file → Deploy.
// Secrets (Edge Functions → Secrets): ANTHROPIC_API_KEY (required),
//   MIDAD_USER_CAP_CENTS (optional, default 50 = $0.50 per user per month),
//   MIDAD_GLOBAL_CAP_CENTS (optional, default 1000 = $10 for all users per month).
// SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const SB_URL = Deno.env.get("SUPABASE_URL")!;
const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const KEY = Deno.env.get("ANTHROPIC_API_KEY");
const USER_CAP = Number(Deno.env.get("MIDAD_USER_CAP_CENTS") || "50");
const GLOBAL_CAP = Number(Deno.env.get("MIDAD_GLOBAL_CAP_CENTS") || "1000");

// Prices in US dollars per million tokens (Dec 2026). Haiku 5.5 costs more above 100K prompt tokens.
const MODELS: Record<string, { model: string; price: (inp: number) => [number, number]; effort: string }> = {
  quick: { model: "claude-haiku-5-5", price: (inp) => (inp > 100_000 ? [0.5, 2.5] : [0.1, 0.5]), effort: "low" },
  default: { model: "claude-sonnet-5-5", price: () => [2, 10], effort: "medium" },
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

async function rpc(name: string, args: unknown) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: SERVICE, Authorization: `Bearer ${SERVICE}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });
  if (!r.ok) throw new Error(`${name} ${r.status} ${await r.text()}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

async function callClaude(body: Record<string, unknown>, extras: { beta?: string; fields?: Record<string, unknown> }) {
  const headers: Record<string, string> = {
    "x-api-key": KEY!,
    "anthropic-version": "2023-06-01",
    "content-type": "application/json",
  };
  if (extras.beta) headers["anthropic-beta"] = extras.beta;
  return await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers,
    body: JSON.stringify({ ...body, ...(extras.fields || {}) }),
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ code: "method" }, 405);
  if (!KEY) return json({ code: "nokey" }, 503);

  // 1) Who is asking? Only signed-in users of the shared project.
  const auth = req.headers.get("Authorization") || "";
  const ur = await fetch(`${SB_URL}/auth/v1/user`, { headers: { Authorization: auth, apikey: ANON } });
  if (!ur.ok) return json({ code: "login" }, 401);
  const user = await ur.json();
  if (!user?.id) return json({ code: "login" }, 401);

  // 2) Input checks.
  let input: { prompt?: string; tier?: string; images?: { media_type?: string; data?: string }[] };
  try { input = await req.json(); } catch { return json({ code: "bad" }, 400); }
  const prompt = String(input.prompt || "");
  if (!prompt) return json({ code: "bad" }, 400);
  if (prompt.length > 300_000) return json({ code: "too_big" }, 413);
  const images = Array.isArray(input.images) ? input.images.slice(0, 6) : [];
  for (const im of images) {
    if (!im?.data || im.data.length > 3_000_000 || !/^image\/(jpeg|png|webp)$/.test(im.media_type || "image/jpeg")) return json({ code: "too_big" }, 413);
  }
  const tier = input.tier === "quick" ? "quick" : "default";
  const M = MODELS[tier];

  // 3) Monthly caps so the bill can never surprise the owner.
  const spent = await rpc("midad_spent", { p_user: user.id });
  if (Number(spent?.total_cents || 0) >= GLOBAL_CAP) return json({ code: "budget" }, 429);
  if (Number(spent?.user_cents || 0) >= USER_CAP) return json({ code: "quota" }, 429);

  // 4) Ask Claude.
  const content: unknown[] = images.map((im) => ({
    type: "image",
    source: { type: "base64", media_type: im.media_type || "image/jpeg", data: im.data },
  }));
  content.push({ type: "text", text: prompt });
  const base = { model: M.model, max_tokens: 8000, messages: [{ role: "user", content }] };
  const extras = tier === "default"
    ? { beta: "server-side-fallback-2026-07-01", fields: { output_config: { effort: M.effort }, fallbacks: "default" } }
    : { fields: { output_config: { effort: M.effort } } };

  let r = await callClaude(base, extras);
  if (r.status === 400) r = await callClaude(base, {}); // if an optional field is refused, retry plain
  for (let i = 0; i < 2 && (r.status === 429 || r.status === 529 || r.status >= 500); i++) {
    await new Promise((s) => setTimeout(s, 2000 * (i + 1)));
    r = await callClaude(base, {});
  }
  if (!r.ok) {
    console.error("anthropic", r.status, await r.text());
    return json({ code: r.status === 429 || r.status === 529 ? "rate_limited" : "server" }, r.status === 429 || r.status === 529 ? 429 : 502);
  }
  const msg = await r.json();

  // 5) Record what it cost, then answer.
  const inTok = Number(msg.usage?.input_tokens || 0) + Number(msg.usage?.cache_creation_input_tokens || 0) + Number(msg.usage?.cache_read_input_tokens || 0);
  const outTok = Number(msg.usage?.output_tokens || 0);
  const [pi, po] = M.price(inTok);
  const cents = ((inTok * pi + outTok * po) / 1_000_000) * 100;
  try { await rpc("midad_add", { p_user: user.id, p_cents: cents, p_in: inTok, p_out: outTok }); } catch (e) { console.error(e); }

  if (msg.stop_reason === "refusal") return json({ code: "refused" }, 422);
  const text = (msg.content || []).filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join("");
  return json({ text, stop: msg.stop_reason });
});
