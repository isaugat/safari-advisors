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

## Deploy to cPanel

1. `npm run package -- https://your-address` builds `deploy/your-address.zip`. The address is fixed at build time, so build once per site (staging, live).
2. Upload the zip to the cPanel home folder, stop the app, then run this in the cPanel Terminal (staging shown; live is `~/safari-live-app` and `~/safariadvisor.com.np.zip`). It removes the old build first: extracting over it leaves a mix of old and new pages.
   `cd ~/safari-staging-app && unzip -tq ~/staging.safariadvisor.com.np.zip && rm -rf .next && unzip -qo ~/staging.safariadvisor.com.np.zip && cat .next/BUILD_ID`
3. In Setup Node.js App, set the startup file to `server.js` and add every variable from `.env.example` except `NEXT_PUBLIC_SITE_URL`. Do not press Run NPM Install: the packages are already in the zip.
4. Start the app again after every upload.

## Before pushing

`npm run lint && npm run build`
