// هامش daily reading reminder (Web Push). Its own table (midad_push) and its own cron job; shares only the
// project's VAPID keys with the other apps. Its schedule uses its OWN key (table midad_secret), not حب's CRON_SECRET. Nothing of حب / ميقات / دين is read or changed.
//  - POST {op:"key"}            → the public VAPID key, so the app can subscribe (public by design)
//  - POST with x-hamish-key     → every 5 min: send the reminder to anyone whose time is due and who hasn't read today
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import webpush from "npm:web-push@3.6.7";

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const subj = (Deno.env.get("VAPID_SUBJECT") || "").trim();
webpush.setVapidDetails(
  /^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(subj) || /^https:\/\//.test(subj) ? subj : "https://mouadb10.github.io/",
  Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!,
);
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Content-Type": "application/json" };

const TX: Record<string, (b?: string) => string> = {
  ar: (b) => b ? `درسك اليوم من «${b}»: 4 دقائق تكفي` : "4 دقائق من كتابك اليوم تكفي",
  fr: (b) => b ? `Ta leçon du jour de « ${b} » : 4 minutes suffisent` : "4 minutes de lecture aujourd'hui suffisent",
  en: (b) => b ? `Today's lesson from "${b}": 4 minutes is enough` : "4 minutes of reading today is enough",
};
function local(tz: string) {
  let p: Record<string, string>;
  try { p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value])); }
  catch { return local("Africa/Casablanca"); }
  return { day: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const { data: k } = await admin.from("midad_secret").select("value").eq("name", "cron").limit(1);
  const key = req.headers.get("x-hamish-key");
  if (!key || !k?.[0]?.value || key !== k[0].value) {
    let b: { op?: string } = {}; try { b = await req.json(); } catch { /* empty */ }
    if (b.op === "key") return new Response(JSON.stringify({ key: Deno.env.get("VAPID_PUBLIC_KEY") }), { headers: cors });
    return new Response("forbidden", { status: 403, headers: cors });
  }
  const { data: subs } = await admin.from("midad_push").select("endpoint,user_id,sub,t,tz,lang,last_day").not("t", "is", null);
  let sent = 0;
  for (const s of subs || []) {
    const now = local(s.tz || "Africa/Casablanca");
    const [h, m] = String(s.t).split(":").map(Number); const due = h * 60 + (m || 0);
    if (now.min < due || now.min - due >= 15 || s.last_day === now.day) continue;
    // read today already? (the synced state record holds minutes read per day)
    const { data: st } = await admin.from("midad_records").select("data").eq("user_id", s.user_id).eq("type", "state").limit(1);
    const days = st?.[0]?.data?.g?.days || {};
    const { data: took } = await admin.from("midad_push").update({ last_day: now.day }).eq("endpoint", s.endpoint).or(`last_day.is.null,last_day.neq.${now.day}`).select("endpoint");
    if (!took?.length || days[now.day] > 0) continue;
    const { data: bk } = await admin.from("midad_records").select("data").eq("user_id", s.user_id).eq("type", "book").eq("deleted", false).order("server_ts", { ascending: false }).limit(1);
    const title = bk?.[0]?.data?.title as string | undefined;
    try {
      await webpush.sendNotification(s.sub as webpush.PushSubscription, JSON.stringify({ title: "هامش", body: (TX[s.lang] || TX.ar)(title), tag: "daily", open: "./" }), { TTL: 6 * 3600, urgency: "high" });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await admin.from("midad_push").delete().eq("endpoint", s.endpoint);
      else console.error("push failed", code);
    }
  }
  return new Response(JSON.stringify({ sent }), { headers: cors });
});
