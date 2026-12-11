import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export const revalidate = 0;
type Feed = { value: number | null; change?: number | null; status: "live" | "unavailable"; source: string; updated?: string };
async function yahoo(symbol: string): Promise<Feed> {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5d&interval=1d`;
    const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000), headers: { "User-Agent": "Mozilla/5.0" } });
    if (!r.ok) throw new Error("feed error");
    const j = await r.json();
    const q = j.chart?.result?.[0]; const closes = q?.indicators?.quote?.[0]?.close?.filter((n: number | null) => n != null) ?? [];
    if (!closes.length) throw new Error("no data");
    const last = closes[closes.length - 1]; const prev = closes.length > 1 ? closes[closes.length - 2] : null;
    return { value: last, change: prev ? ((last - prev) / prev) * 100 : null, status: "live", source: "Yahoo Finance · futures/index proxy", updated: new Date().toISOString() };
  } catch { return { value: null, status: "unavailable", source: "Yahoo Finance request failed" }; }
}
async function fred(series: string): Promise<Feed> {
  const key = process.env.FRED_API_KEY;
  if (!key) return { value: null, status: "unavailable", source: "FRED · API key not configured" };
  try {
    const u = `https://api.stlouisfed.org/fred/series/observations?series_id=${series}&api_key=${key}&file_type=json&sort_order=desc&limit=2`;
    const r = await fetch(u, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error("FRED error");
    const rows = (await r.json()).observations ?? [];
    const valid = rows.filter((x: { value: string }) => x.value !== ".");
    if (!valid.length) throw new Error("no observations");
    const value = Number(valid[0].value); const prev = valid[1] ? Number(valid[1].value) : null;
    return { value, change: prev == null ? null : value - prev, status: "live", source: "FRED · latest published observation", updated: valid[0].date };
  } catch { return { value: null, status: "unavailable", source: "FRED request failed" }; }
}
export async function GET() {
  const [gold, dxy, vix, oil, us10y, us2y, tips, btc] = await Promise.all([
    yahoo("GC=F"), yahoo("DX-Y.NYB"), yahoo("^VIX"), yahoo("CL=F"),
    fred("DGS10"), fred("DGS2"), fred("DFII10"),
    fetch("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT", { cache: "no-store", signal: AbortSignal.timeout(8000) })
      .then(async r => r.ok ? { value: Number((await r.json()).price), status: "live" as const, source: "Binance public spot API" } : { value: null, status: "unavailable" as const, source: "Binance request failed" })
      .catch(() => ({ value: null, status: "unavailable" as const, source: "Binance request failed" }))
  ]);
  return NextResponse.json({ asOf: new Date().toISOString(), feeds: { gold, dxy, vix, oil, us10y, us2y, tips, btc }, note: "GC=F is a gold futures proxy, not broker spot XAUUSD. Macro data uses latest published values and may lag." }, { headers: { "Cache-Control": "no-store" } });
}