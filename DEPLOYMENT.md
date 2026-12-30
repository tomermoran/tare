# Deployment

Tare runs on **Vercel** (hosting) with a **Turso** database (hosted libSQL).
Both sit in Frankfurt, the nearest region to Israel: the Turso group is in
`aws-eu-central-1` and `vercel.json` pins Vercel Functions to `fra1`.

Locally nothing changes: with no `DATABASE_URL` the app uses the SQLite file
`./data/tare.db`. The same driver (`@libsql/client`, Drizzle's `turso`
dialect) talks to both, so production differs only in environment variables.

## Environment variables

Set in Vercel (Project → Settings → Environment Variables, Production only).
Never commit values; `.env.example` lists the names.

| Name | What | Secret |
| --- | --- | --- |
| `DATABASE_URL` | `libsql://…` from `turso db show tare --url` | yes |
| `DATABASE_AUTH_TOKEN` | `turso db tokens create tare` | yes |
| `NEXT_PUBLIC_FIREBASE_*` (4) | Firebase web app config | no, public by design |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Firebase service account | yes |
| `INVITE_SECRET` | `openssl rand -base64 32`; production's own value | yes |
| `APP_ORIGIN` | The public origin, e.g. `https://tare-xi-five.vercel.app` | no |

Changing `INVITE_SECRET` cancels every invite link already sent.
Changing `APP_ORIGIN` (for example, for a custom domain) needs a redeploy.

## Database changes

Migrations are not run by the build. Before deploying code that needs a new
migration, apply it to Turso from a machine with the Turso credentials in the
gitignored `.env.production.local`:

```bash
npm run db:migrate:prod
```

```bash
npm run db:seed:prod
```

The seed loads the hardware and coffee catalogs and is safe to run again.

`.env.production.local` holds two lines, `DATABASE_URL=` and
`DATABASE_AUTH_TOKEN=`. Make a new token with `turso db tokens create tare`;
revoke all of them with `turso db tokens invalidate tare`.

## Deploying

With the GitHub repository connected in Vercel, every push to `main` deploys
to production and every pull request gets a preview. Previews run against the
production variables only if they are also set for the Preview environment;
they are not, so previews have no database and are for looking only.

From the CLI, `vercel deploy --prod` uploads the working folder.
`.vercelignore` keeps the local database, env files and tooling out of it.

## Sign-in

On iPhone, Google sign-in leaves Tare and comes back (a redirect). Safari 16.1
and later only lets the result through when Firebase's helper pages are on
Tare's own address, so `next.config.ts` passes `/__/auth/*` on to the Firebase
project (`src/lib/firebase/authProxy.ts`). That does nothing until
`NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` names Tare's address. `<host>` below is the
production host people open, without `https://`, e.g. `tare-xi-five.vercel.app`.

Do these in order. Changing the Vercel variable first breaks Google sign-in
everywhere, desktop included, with `redirect_uri_mismatch`.

1. **Deploy** the code with the proxy. `https://<host>/__/auth/handler` must
   no longer be Tare's 404 page.
2. **Google Cloud console**, in the Firebase project: APIs & Services →
   Credentials → OAuth 2.0 Client IDs → "Web client (auto created by Google
   Service)". Add, and keep what is already there:
   - Authorized JavaScript origins: `https://<host>`
   - Authorized redirect URIs: `https://<host>/__/auth/handler`
3. **Firebase console**: Authentication → Settings → Authorized domains
   includes `<host>`. Keep the `firebaseapp.com` entry.
4. **Vercel**: Project → Settings → Environment Variables → Production. Set
   `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` to `<host>` (no `https://`, no path).
5. **Redeploy** production without the build cache: the value is built into
   the browser code.

Then run `docs/qa/google-sign-in.md`. To undo, set the variable back to
`<project-id>.firebaseapp.com` and redeploy.

Redirect sign-in works only on the one host in the variable, so share links to
that host. Keep `firebaseapp.com` in `.env.local`: the helpers need HTTPS,
which `localhost` doesn't have.

## Custom domain

```bash
vercel domains add example.com
```

Then set the DNS records Vercel prints (usually an `A` record for the apex
and a `CNAME` for `www`), set `APP_ORIGIN` to it, and repeat
steps 2 to 5 of "Sign-in" for the new host.

## Checks after a deploy

- `vercel logs --deployment <url> --query 'level:error'` is empty.
- The `x-vercel-id` response header starts with `fra1`.
- Logging a shot works end to end.
