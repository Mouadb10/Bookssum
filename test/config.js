// Same Supabase project as ميقات, دين and حب: one Google account works in all apps.
// The anon key is public by design: Row Level Security only lets each user see their own rows.
// The Claude API key is NEVER here: it lives only as a Supabase secret used by the midad-ai Edge Function.
window.MIDAD_CONFIG = {
  SUPABASE_URL: "https://ypdnhlezyyjcdmtkgera.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlwZG5obGV6eXlqY2RtdGtnZXJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5OTg2NzQsImV4cCI6MjExMTU3NDY3NH0.SLxoZm7LOLjrq-EIy7Qs8ac2REBgnGM55uT6opQJRSA",
  // Donation details: same window in all apps. Bank first, Cash Plus second, PayPal under "other ways".
  DONATE: { bank: "CIH Bank", rib: "230590243919721101540043", cihAccount: "2439197211015400", cashplus: "0631519475", paypal: "Mouadbahiri0@gmail.com" },
  APPS: { miqat: "https://mouadb10.github.io/miqat/", dayn: "https://mouadb10.github.io/kunnash/", hob: "https://mouadb10.github.io/New-one/" }
};
