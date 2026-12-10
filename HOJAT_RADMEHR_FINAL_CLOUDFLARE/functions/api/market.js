
const IDS = "bitcoin,ethereum,binancecoin,solana,ripple";
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const cache = caches.default;
  const key = new Request(url.origin + "/api/market-cache-v1");
  let response = await cache.match(key);
  if (!response) {
    try {
      const headers = { "accept": "application/json" };
      if (env.COINGECKO_DEMO_API_KEY) headers["x-cg-demo-api-key"] = env.COINGECKO_DEMO_API_KEY;
      const upstream = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=" + IDS + "&vs_currencies=usd&include_24hr_change=true", { headers, cf: { cacheTtl: 60, cacheEverything: true } });
      if (!upstream.ok) throw new Error("market_provider_unavailable");
      const data = await upstream.json();
      const out = {};
      for (const id of IDS.split(",")) {
        const row = data[id];
        if (row && Number.isFinite(row.usd)) out[id] = { usd: row.usd, change24h: Number(row.usd_24h_change || 0) };
      }
      response = new Response(JSON.stringify({ ...out, updatedAt: new Date().toISOString(), source: "CoinGecko" }), {
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60", "access-control-allow-origin": url.origin }
      });
      await cache.put(key, response.clone());
    } catch {
      return Response.json({ error: "live_data_unavailable" }, { status: 503, headers: { "cache-control": "no-store" } });
    }
  }
  return new Response(response.body, { headers: { ...Object.fromEntries(response.headers), "cache-control": "public, max-age=60" } });
}
