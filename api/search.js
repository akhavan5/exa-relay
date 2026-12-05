// رله‌ی Exa روی Vercel (Edge) — آدرس نهایی: https://<پروژه>.vercel.app/api/search
// متغیر محیطی لازم در Vercel: RELAY_TOKEN
export const config = { runtime: "edge" };

export default async function handler(req) {
  if (req.headers.get("x-relay-token") !== process.env.RELAY_TOKEN) return new Response("forbidden", { status: 403 });
  const r = await fetch("https://api.exa.ai/search", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": req.headers.get("x-api-key") || "" },
    body: await req.text(),
  });
  return new Response(r.body, { status: r.status, headers: { "content-type": r.headers.get("content-type") || "application/json" } });
}
