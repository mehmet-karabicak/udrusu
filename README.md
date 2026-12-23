# udrusu

Interactive Arabic study for readers of the Arabic alphabet. Book 1 includes 23 lessons and six checkpoints.

## Development

Use Node 24 or newer. Run node local.mjs to serve http://127.0.0.1:3417 with local SQLite in .private. Set HALA_DATA to relocate the directory. The Windows launcher uses the same entry point. Run npm ci and npm test for account checks. The app directory contains optional Next.js development routes.

## Railway

Deploy the repository root using Dockerfile and railway.toml. Add PostgreSQL and reference its private DATABASE_URL in the web service. The container runs as an unprivileged user, binds PORT, and requires a live database at startup. GET /healthz checks PostgreSQL. The web app accepts same-origin HTTPS account requests for udrusu.com, RAILWAY_PUBLIC_DOMAIN and optional APP_HOST (hostname only). Never commit environment files, account data, or backups.

## Accounts and operations

The production database starts empty. Export learning progress from a local profile and import it into an online profile if needed. Import replaces progress. Passwords and administrator access do not transfer. Local mode uses private recovery codes. Hosted mode enables email when RESEND_API_KEY is present. Never grant administrative privileges based on email alone.

Before schema changes back up the PostgreSQL volume and verify restore procedures. Check health, account login and progress sync after deployments. Roll back the web service from Railway deployment history if required. Keep database changes backwards compatible.

## Transactional email

Verify udrusu.com in Resend and create a sending-only key scoped to that domain. Store RESEND_API_KEY in Railway web service variables and deploy. Keep the key server-side. Verification and reset messages come from accounts, welcomes from hello and password changes from security at udrusu.com. Codes expire in 15 minutes, with five attempts and a one-minute resend cooldown. Verification requires a code before new account creation. Existing users can verify from My account. Legacy saved recovery codes remain usable until a password change.

Run npm test for mocked delivery. After activation, test each flow with a mailbox you own and check delivery in the Resend dashboard. Welcome and password-change notifications are best effort after retries. Rotating the key requires a redeploy. Removing it reverts to legacy recovery-code mode.
