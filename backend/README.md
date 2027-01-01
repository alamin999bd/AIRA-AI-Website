# AIRA Secure Delivery Backend (staged)

This is a Cloudflare Workers + D1 + **private GitHub Releases** backend for manual owner approval. It does not process payments. The APK is served from a private GitHub repository; no R2 bucket is required.

## Buyer and owner flow
1. Buyer contacts the owner using the website's WhatsApp, Telegram or email links.
2. Owner confirms availability and payment instructions privately (bKash, Nagad or another agreed app).
3. Buyer pays and sends the transaction ID and screenshot privately to the owner.
4. Owner verifies the money in the actual receiving account. A screenshot or transaction ID alone is not proof.
5. Owner creates a pending order in the private admin dashboard and approves only after verification.
6. The Worker issues a random one-time download URL, valid for 24 hours. The token is stored only as a SHA-256 hash in D1.
7. The Worker retrieves the APK asset from the latest private GitHub Release and streams it to the buyer. The repository is never made public.

No PIN, OTP, bank login, card data, or payment screenshot is collected by this backend.

## Current status
- Source code is staged but **not deployed**.
- The D1 database `aira-orders` was created by the owner; its database ID still needs to be added as a GitHub Actions secret.
- The private release repository is `alamin999bd/AIRA-Private-Releases`.
- No GitHub read token, Cloudflare API token, account ID, admin token, Worker URL, or APK release has been configured.
- Do not approve orders until a verified signed APK is uploaded as `AIRA-AI.apk` to a GitHub Release in the private repository.
- Consumer distribution must remain paused until the Google Gemini API eligibility question is resolved and the final APK is approved for distribution.

## Required secrets
In the **website repository** `alamin999bd/AIRA-AI-Website`, open Settings → Secrets and variables → Actions and add:

- `CLOUDFLARE_API_TOKEN`: Cloudflare API token for Workers Scripts edit and D1 edit.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare account ID.
- `CLOUDFLARE_D1_DATABASE_ID`: ID of the existing `aira-orders` D1 database.
- `AIRA_ADMIN_TOKEN`: random secret with at least 32 characters.
- `GITHUB_RELEASES_TOKEN`: fine-grained GitHub personal access token with read-only Contents access to `AIRA-Private-Releases` (and repository Metadata read). Do not grant write access.

Never send any token, password, database ID, or account ID in chat. Enter secret values directly into GitHub Actions Secrets.

## Deploy
1. Confirm the Cloudflare account and D1 database exist.
2. Create a Cloudflare API token with the minimum Workers Scripts edit and D1 edit permissions for the account. No R2 permission is needed.
3. Create a GitHub fine-grained PAT restricted to only `AIRA-Private-Releases`, with read-only Contents permission. Store it as `GITHUB_RELEASES_TOKEN` in the website repository Actions secrets.
4. Add all five secrets listed above.
5. Open GitHub Actions → `Deploy AIRA Secure Delivery Worker` → Run workflow. The workflow applies `schema.sql` to D1, deploys the Worker, and uploads the admin and GitHub read tokens as Worker secrets.
6. Check `GET /health` and connect the owner dashboard at `https://alamin999bd.github.io/AIRA-AI-Website/admin/`.

## Private APK release
When the final signed APK is approved:
1. In `AIRA-Private-Releases`, create a GitHub Release (for example tag `v1.0.0`).
2. Attach the exact APK file with the name `AIRA-AI.apk`.
3. Keep the repository and release private.
4. The Worker uses the latest release and the asset name above. It checks that the asset exists before approving an order.

Do not upload an APK to the website repository or make the private release repository public.

## API
All admin requests require `Authorization: Bearer $ADMIN_TOKEN`.

- `GET /health` — service status.
- `GET /admin/orders` — list recent orders.
- `POST /admin/orders` — create a pending order after manual payment verification.
- `POST /admin/orders/<ORDER_ID>/approve` — issue a one-time 24-hour link, only if the private APK release exists.
- `POST /admin/orders/<ORDER_ID>/reject` — reject a pending order.
- `GET /download/<TOKEN>` — retrieve the private APK once.

The download is marked used immediately before streaming. If a network interruption occurs after the stream starts, the link may be consumed; owner recovery must be handled manually. The link is a bearer credential: send it only to the verified buyer.

## Before public use
- Deploy and security-test the Worker.
- Verify unauthenticated admin calls return 401.
- Test pending, rejected, expired, reused and concurrent download attempts.
- Confirm the APK signature and checksum independently.
- Update privacy policy and publish a clear support/refund policy.
- Resolve AI-provider terms and distribution eligibility.
- Add Cloudflare rate limiting and monitor Worker logs.

This scaffold is not a payment processor or security certification.
