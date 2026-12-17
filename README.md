# Pandit Karan Sharma — WhatsApp Lead Landing Page

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Lucide React.
Frontend only — no backend, database, API keys or environment variables. Deploys on Vercel as-is.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

- **All content (Hindi + English):** `src/config/site.ts`
- **How to edit anything:** see `EDITING_GUIDE.md`
- Hindi is the default language; the हिंदी / English switch is remembered per visitor.
- Every WhatsApp click pushes `whatsapp_click` (with `cta_source`) to GTM / GA4 / Meta Pixel if installed.

## Before going live
- [ ] Higher-resolution photos of Pandit Ji (current ones are screenshots, ~530 px wide)
- [ ] Real WhatsApp review screenshots → `previewMode: false`
- [ ] Real YouTube links
- [ ] Facebook / Instagram URLs
- [ ] Real domain in `domain`
- [ ] Confirm credentials (PhD, 100K+, countries) and free-slot numbers are accurate
