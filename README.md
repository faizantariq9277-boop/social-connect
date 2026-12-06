# Social Connect

Dark Neon 3D social community starter built with Next.js + Supabase. Responsive web app / PWA-ready foundation.

## Included now
- Responsive dark-neon social feed UI (English + Urdu labels)
- Supabase email sign-up and login
- Read latest posts from Supabase
- Publish text posts and posts with an image URL
- Basic like interaction (persistent likes table is prepared; demo likes are local)
- Database schema with Row Level Security for profiles, posts, likes, comments and follows
- Premium membership teaser UI

## Important scope note
This is a working starter/MVP foundation, not a finished production social network. Stories, real-time chat, push notifications, comments UI, follow UI, moderation/admin tools, image/video upload workflow, ad serving and paid subscriptions still need implementation and provider configuration. Premium payments and ads are not activated by this starter.

## 1. Create Supabase project
1. Open https://supabase.com and create a project.
2. In Project Settings > API, copy Project URL and anon/public key.
3. In SQL Editor, run `supabase/schema.sql`.
4. In Storage, create a public bucket named `post-media` if you want media uploads later.

## 2. Configure locally
1. Install Node.js on a computer, or use a cloud development environment that supports Next.js.
2. Extract this ZIP.
3. Copy `.env.example` to `.env.local`.
4. Fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Run:
   ```bash
   npm install
   npm run dev
   ```
6. Open http://localhost:3000

## 3. Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In https://vercel.com choose Add New > Project and import the repository.
3. Add the same two environment variables in Project Settings > Environment Variables.
4. Deploy.

## 4. Mobile use
The site is responsive and works in a mobile browser. In Safari/Chrome use Share/Menu > Add to Home Screen to create an app-like shortcut. A native Android APK is not included.

## Security
- Never put a Supabase service-role key in browser code or in `NEXT_PUBLIC_` variables.
- Keep RLS enabled. Review policies and add rate limiting, spam controls, age/safety rules, privacy policy and terms before public launch.
- Do not collect unnecessary personal data.

## Monetization roadmap
- Ads: integrate a suitable ad provider only after approval and privacy/consent setup.
- Premium: integrate a payment provider that supports your target countries; verify subscriptions server-side with webhooks. Do not mark a user premium based only on a client-side flag.
