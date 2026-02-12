# Morph

AI-powered content repurposer: paste a YouTube or Medium URL and get LinkedIn posts, tweets, and an Instagram Reels script.

## Stack

- **Monorepo**: Turborepo, pnpm workspaces
- **Web**: Next.js 14 (App Router), TypeScript, Tailwind, Radix/shadcn-style UI
- **Mobile**: Expo (React Native), same API as web
- **Backend**: Next.js API routes + server actions; OpenAI for generation
- **Auth**: Supabase (email magic link + Google OAuth)
- **Database**: Supabase (PostgreSQL) – optional for future history/usage

## Prerequisites

- Node 18+
- pnpm 9
- Supabase project
- OpenAI API key

## Setup

### 1. Clone and install

```bash
cd morph
pnpm install
```

### 2. Environment variables

Copy the example and fill in values:

```bash
cp .env.example .env.local
```

Edit `apps/web/.env.local` (or root `.env.local` used by Next.js):

- `NEXT_PUBLIC_SUPABASE_URL` – from Supabase project settings
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` – from Supabase project settings
- `OPENAI_API_KEY` – from OpenAI dashboard
- `OPENAI_MODEL` – optional, default `gpt-4o-mini`
- `NEXT_PUBLIC_APP_URL` – e.g. `http://localhost:3000`

For **mobile**, create `apps/mobile/.env` (or use EAS env):

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_API_URL` – e.g. `http://localhost:3000` (use your machine IP for device)

### 3. Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. In Authentication → URL Configuration, set:
   - Site URL: `http://localhost:3000` (or your production URL)
   - Redirect URLs: `http://localhost:3000/auth/callback`, `morph://dashboard`
3. Enable Email (magic link) and Google (or other) providers as needed.

### 4. Run web

```bash
pnpm dev:web
# or from apps/web: pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with magic link or Google, then use **New** to paste a YouTube or Medium URL and generate content.

### 5. Run mobile

```bash
cd apps/mobile
pnpm install
pnpm dev
```

Scan the QR code with Expo Go. Set `EXPO_PUBLIC_API_URL` to your machine’s LAN IP (e.g. `http://192.168.1.10:3000`) so the device can reach the API.

## Project structure

```
morph/
├── apps/
│   ├── web/          # Next.js app (API + pages)
│   └── mobile/       # Expo app
├── packages/
│   ├── core/         # Shared types and utils
│   ├── ui/           # Shared UI (placeholder)
│   └── config/       # Shared config (placeholder)
├── .env.example
├── turbo.json
└── pnpm-workspace.yaml
```

## API

- **POST /api/repurpose** – body: `{ "url": string, "type": "youtube" | "medium" }`. Returns generated LinkedIn posts, tweets, and Reels script. Used by web (server action) and mobile (fetch).

## Deployment

- **Web**: Vercel. Set env vars in project settings; build command `pnpm build` (from root with turbo) or from `apps/web`.
- **Mobile**: EAS Build. Configure `app.json` and set env in EAS.

## License

MIT
