# Morph Project Rules

- **Monorepo**: Turborepo with apps (web, mobile) and packages (core, ui, config).
- **TypeScript**: Strict mode everywhere. No `any` without justification.
- **Web**: Next.js 14+ App Router, TypeScript, Tailwind, shadcn/ui or Radix.
- **Mobile**: Expo + React Native in apps/mobile, same API as web.
- **Backend**: Next.js API routes + server actions; shared types from @morph/core.
- **AI**: OpenAI or Anthropic for generation; youtube-transcript for YouTube; fetch/readability for Medium.
- **Auth**: Supabase Auth (email + magic link + Google OAuth).
- **Style**: ESLint + Prettier; consistent folder structure; error boundaries and toasts (sonner).
