# DishWhere — Landing Site

Next.js 14 landing page for dishwhere.app with:
- Email waitlist (stored in Supabase)
- Confirmation email on signup (sent via Resend)
- Ready for Vercel deployment

---

## Stack

| Layer | Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | Supabase (reuse your existing project) |
| Email | Resend |
| Hosting | Vercel |

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the Supabase waitlist table

In your Supabase project → SQL Editor, run the contents of `supabase-waitlist.sql`.

### 3. Set up Resend

1. Sign up at [resend.com](https://resend.com) (free tier is generous — 3,000 emails/month)
2. Add and verify your domain: `dishwhere.app`
   - Resend walks you through adding DNS records to your domain registrar
   - Once verified, you can send from any address like `hello@dishwhere.app`
3. **Gmail note:** Resend sends on behalf of your domain — your DishWhere Gmail is great for *receiving* replies, but Resend handles the actual sending infrastructure. Set `RESEND_FROM_EMAIL=hello@dishwhere.app` and put your Gmail in Resend's reply-to if you want replies to land there.
4. Copy your Resend API key

### 4. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
RESEND_API_KEY=re_your_key
RESEND_FROM_EMAIL=hello@dishwhere.app
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

```bash
# Install Vercel CLI if needed
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel at vercel.com for automatic deploys on push.

**Add your env vars** in Vercel → Project → Settings → Environment Variables (same four keys as `.env.local`).

**Add your custom domain** in Vercel → Project → Settings → Domains → add `dishwhere.app`.

---

## Swapping in real app store links

When your app is live, update `app/page.tsx` — find the store buttons section and change the `<div>` wrappers to `<a href="...">` tags with your real App Store and Google Play URLs. Remove the `opacity-60` and `Soon` badges.

---

## Exporting your waitlist

From Supabase → Table Editor → waitlist → Export CSV. Or use the service role key in a script to query the table.
