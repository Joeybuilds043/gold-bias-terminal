# GOLD BIAS TERMINAL

A dark, gold-accented market dashboard starter for macro-led gold analysis. Designed to run on a $0 software budget using public feeds and free hosting tiers.

## Included
- Next.js 14, React, TypeScript, Tailwind
- Gold futures proxy (GC=F), DXY, VIX and WTI through Yahoo Finance's chart endpoint
- BTCUSDT public ticker through Binance
- US 10Y, US 2Y and 10Y TIPS real yield through FRED
- Feed status, manual refresh, 60-second auto-refresh toggle and PKT clock
- Responsive dashboard and source transparency

## Important data limits
- GC=F is a futures proxy. It is not broker spot XAUUSD.
- Yahoo Finance's chart endpoint is unofficial and may rate-limit or change.
- FRED requires a free API key. Set `FRED_API_KEY` in your hosting environment.
- CoinGlass heatmaps, COT positioning and a full live economic calendar are not included yet. This UI marks them unavailable rather than inventing values.
- The bias score is intentionally not active in this starter. A score should only be enabled after its input data and methodology are tested.

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add your free FRED key if desired.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Deploy free
Push to GitHub and import the repository into Vercel's free tier or deploy to a compatible free hosting tier. Add `FRED_API_KEY` as an environment variable. Free-tier limits and provider terms can change.

## Disclaimer
Research dashboard only. Not investment advice. Data may be delayed or unavailable.
