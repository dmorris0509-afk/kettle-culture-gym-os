# Kettle Culture — The Intelligence Gym

**Tagline:** Don't just use intelligence. Train it.

A mobile-first community fitness experience for improving intelligence systems through repeatable practice, peer support, and evidence-backed progress.

## Current release

**Gym OS v0.1 — Live local-first prototype**

The working tree includes Supabase Auth UI, account session handling, profile/training sync code, and a namespaced RLS migration. The core migration has now been applied to the selected Supabase project. Both Kettle Culture tables have RLS enabled and forced, ownership-scoped policies, and least-privilege grants. The two GitHub Actions build secrets (`VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`) are configured. The deployment workflow injects them at build time; no key is stored in source control. Before account flows are considered production-ready, add the GitHub Pages URL to Supabase Auth's allowed redirect URLs, verify the Site URL and email delivery settings, and complete sign-up/sign-in and cross-device tests.

### Included
- Six training rooms: Weight Room, Exercise Room, Spotter Station, Sports Arena, Rec Room, Recovery Room
- Member athlete profile
- Workout completion and XP progression
- Spotter assist logging
- Team challenge concept
- Personal records and illustrative leaderboard
- Responsive desktop and mobile layouts
- Browser-local persistence for prototype progress

### Important limitations
- Cloud schema is provisioned, but production authentication is not enabled on the live site until environment variables, email confirmation, and end-to-end tests are complete.
- Until deployment is configured, the live site continues to store progress in the current browser only.
- Demo leaderboard members are illustrative, not real people.
- XP is a participation mechanic, not proof of model capability.
- Capability scores and avatar growth are visual metaphors. Actual improvement must be demonstrated with repeatable task tests.
- LinkedIn integration is not connected. LinkedIn remains the community headquarters; this app is the training facility.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Roadmap
1. Persistent accounts and athlete profiles
2. Shared workout records and peer-confirmed spotter assists
3. Repeatable capability benchmarks and evidence receipts
4. Team competitions and verified leaderboards
5. LinkedIn community workflow and shareable achievement cards
6. Production deployment and operational monitoring

## Product principle

**Evidence before complexity.** Reward meaningful improvement, not comment volume. Protect member privacy and never imply that ordinary prompts or comments directly retrain a model's underlying weights.
