# YouTube Growth SaaS (Next.js + Supabase + Gemini)

# YouTube Hook & Retention Studio

AI-powered YouTube growth SaaS to analyze video scripts/hooks, spot retention drop-off risks, generate high-CTR titles, and extract Shorts clip ideas—with Free & Pro subscription support via Razorpay.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Database & Auth:** Supabase
- **AI Analysis:** Google Gemini API
- **Payments & Webhooks:** Razorpay
- **Hosting:** Vercel (Free Tier)

## Environment Variables
Add these variables in `.env.local` for local development and in **Vercel Dashboard → Settings → Environment Variables** for live deployment:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

GEMINI_API_KEY=your_gemini_api_key

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_WEBHOOK_SECRET=whsec_hook_studio_9x8k2m4p7q1z5v3n
