# VPS staging deployment

Build from the reviewed commit: `docker build -t cryptosharia-profile:staging-$(git rev-parse --short HEAD) .`. Replace the Compose image tag with the SHA tag before deploying. Create the external `cryptosharia_proxy` network separately and proxy HTTPS to `cryptosharia-profile-staging:3000` with Nginx Proxy Manager. Supply runtime `ORIGIN`, `PUBLIC_APP_URL`, `PUBLIC_CS_API_URL`, and `CS_API_KEY` in protected `.env.staging`. PUBLIC values are exposed to clients and must not contain secrets. Health checks liveness only.

The app depends on the CryptoSharia API and assets it returns, potentially including Vercel Blob URLs. Firebase and Supabase are not direct dependencies found in this repository. API and asset/data migration and verification remain separate cutover blockers. The default adapter remains auto for Vercel; `ADAPTER=node npm run build` selects Node.
