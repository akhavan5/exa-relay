// رله‌ی واحد Tavily + Exa روی Vercel (Edge) — فایل: api/search.js ← آدرس نهایی: https://<پروژه>.vercel.app/api/search
// متغیر محیطی لازم در Vercel: RELAY_TOKEN
// هدر x-relay-target: «tavily» یا «exa» (پیش‌فرض exa؛ پس با رله‌ی قبلی سازگار است)
export const config = { runtime: "edge" };

export default async function handler(req) {
  if (req.headers.get("x-relay-token") !== process.env.RELAY_TOKEN) return new Response("forbidden", { status: 403 });
  const tavily = (req.headers.get("x-relay-target") || "").toLowerCase() === "tavily";
  const r = await fetch(tavily ? "https://api.tavily.com/search" : "https://api.exa.ai/search", {
    method: "POST",
    headers: tavily
      ? { "content-type": "application/json", authorization: req.headers.get("authorization") || "" }
      : { "content-type": "application/json", "x-api-key": req.headers.get("x-api-key") || "" },
    body: await req.text(),
  });
  return new Response(r.body, { status: r.status, headers: { "content-type": r.headers.get("content-type") || "application/json" } });
}
