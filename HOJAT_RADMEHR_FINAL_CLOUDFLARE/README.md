# HOJAT RADMEHR — Cloudflare Pages package

## Included
- 54 pre-rendered localized HTML pages: 9 sections × 6 locales (en, fa, ar, zh, fr, ru)
- Shared CSS and JavaScript assets
- Cloudflare Pages Functions for crypto market data and contact delivery
- SEO metadata, canonical/hreflang tags, sitemap, robots, and security headers

## Deploy
1. Upload this folder to a Git repository and connect it to Cloudflare Pages, or use Wrangler Pages deployment.
2. Build command: none. Build output directory: `.` (the project root).
3. Confirm the production domain. Canonical URLs currently use `https://hojatradmehr.ir`; change these if the final production domain differs.
4. Configure Pages Functions environment variables:
   - `RESEND_API_KEY` — Resend API key
   - `FROM_EMAIL` — a sender address on a domain verified in Resend
   - `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile secret key
   - `COINGECKO_DEMO_API_KEY` — optional CoinGecko Demo API key
5. Replace `YOUR_TURNSTILE_SITE_KEY` in all six contact page HTML files with the actual Turnstile site key. The Turnstile client script and token callbacks are already wired; the widget token is submitted to the server for verification.
6. Verify Resend sender-domain DNS (SPF/DKIM) and test delivery to `host_net9@yahoo.com`.
7. Test all routes, mobile navigation, language switching, market API, Turnstile, and contact email before announcing launch.

## Important implementation notes
- Cryptocurrency cards use CoinGecko data only. Gold, silver and oil are intentionally omitted until a suitable commodity-data provider and credentials are configured. No fabricated prices are displayed.
- Contact form is intentionally inactive until Turnstile and Resend are configured and tested.
- WhatsApp contact: +46 769 127 160.
- No real audio/video files were provided, so the Music page uses honest empty-state copy rather than fake releases.
- Investment partnership wording is a non-guaranteed proposal, not a promise of returns or a claim to be a regulated fund/asset manager. Obtain jurisdiction-specific legal review before offering or operating any arrangement.
- Translations are first-pass localized copy and should receive native-speaker review before broad international publication.
- Review CSP and HSTS settings against final hosting configuration and all third-party services before production.

## Project documentation

Higher-level project governance and delivery records are maintained in `/docs/`.

The shared interface uses an original editorial visual system and locally hosted SVG artwork; it does not depend on third-party font or image CDNs.
