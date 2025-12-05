# Vercel Vite React + Stripe Serverless Example

Structure:
- /app              - Vite React app
- /api              - Vercel Serverless Functions (create-checkout-session, webhook, download)
- vercel.json       - Vercel configuration
- package.json      - root scripts to build
- the_secret_pdf.pdf - placeholder protected PDF

ENV variables (set these in Vercel dashboard):
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET
- DOMAIN (e.g. https://your-project.vercel.app)

Notes:
- This project uses in-memory Set for fulfilledOrders (demo only). For production use a persistent DB (Redis, Supabase, MongoDB).
- Stripe webhook verification requires STRIPE_WEBHOOK_SECRET.
