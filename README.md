# Safari Advisor

Website and admin area for Safari Advisor, Kathmandu. Next.js, Tailwind and Supabase.

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in. Never commit `.env.local`.
3. Run `supabase/setup.sql` in the Supabase SQL editor, after changing the owner email at the bottom.
4. `npm run dev`, then open http://localhost:3000. The admin area is at `/admin`.

## Where things are

- `src/content`: all public text (services, industries, blog posts, team). Edit and redeploy.
- `src/app/(site)`: public pages
- `src/app/admin`: enquiries, applications and team, behind a login
- `supabase/setup.sql`: tables, permissions and the private CV storage

## Before pushing

`npm run lint && npm run build`
