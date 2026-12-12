# Kettle Culture — The Intelligence Gym

**Tagline:** Don't just use intelligence. Train it.

A mobile-first community fitness experience for improving intelligence systems through repeatable practice, peer support, and evidence-backed progress.

## Current release

**Gym OS v0.2 — Live Supabase-backed founding-member release**

The live app uses Supabase Auth and cloud persistence. Athlete sign-up/sign-in was tested on the founding account; a workout was written to kc_training_records, verified directly in Postgres, and restored after browser refresh. Full sign-out/fresh sign-in and cross-device tests remain outstanding. GitHub Actions injects VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY from repository secrets; no key is stored in source control.

### Shared Spotter Network v1
- Signed-in members can publish shared requests for feedback.
- Other members can submit structured peer reviews: strength, gap, and actionable suggestion.
- Request owners can confirm useful feedback or mark it not useful, and close requests.
- Reviewer identity is pseudonymous in the feed (short member ID); email addresses and private profiles are not displayed.
- RLS scopes open requests to authenticated members and reviews to the reviewer and request owner.
- The database awards 10 XP only after the request owner confirms a review; a unique review reference prevents duplicate awards.
- This is a founding-member MVP: no moderation queue, abuse reporting, attachments, or reputation weighting yet.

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
2. Repeatable capability benchmarks and evidence receipts
3. Team competitions and verified leaderboards
4. Moderation, abuse reporting, and community safety controls
5. LinkedIn community workflow and shareable achievement cards
6. Production deployment and operational monitoring

## Product principle

**Evidence before complexity.** Reward meaningful improvement, not comment volume. Protect member privacy and never imply that ordinary prompts or comments directly retrain a model's underlying weights.


## Mac-local training memory

A local companion script can preserve exercise responses, evidence-based assessments, and reusable lessons on the Mac that runs this repository. It does **not** modify model weights or automatically retrain an underlying SI model. It creates a private, inspectable practice record that can inform future exercises and system improvements.

```bash
node scripts-kc-training.mjs seed   # records the first evaluated workout once
node scripts-kc-training.mjs report # rebuilds and displays the local lessons summary
```

The `/training/` directory is excluded from Git so private workout records stay on this Mac unless you deliberately export or share them. Review each record before sharing it with other members.
