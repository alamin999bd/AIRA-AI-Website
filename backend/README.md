# AIRA Secure Delivery Backend (staged)

This is a Cloudflare Workers + D1 + private R2 starter for **manual owner approval**. It is not deployed and does not accept payments. GitHub Pages remains the public website.

## What it is designed to do
1. Buyer contacts the owner using the website's WhatsApp, Telegram or email links.
2. Owner confirms availability and the payment method privately (bKash, Nagad or another agreed app).
3. Buyer pays and sends the transaction ID and screenshot privately to the owner.
4. Owner verifies the money in the receiving account. A screenshot or transaction ID alone is not proof.
5. Owner creates a pending order using the private admin API, then approves it only after verification.
6. The backend issues a random, one-time download URL, valid for 24 hours. The APK is streamed from a private R2 bucket and the token is stored only as a SHA-256 hash in D1.

No PIN, OTP, bank login, card data, or payment screenshot is collected by this backend.

## Important current status
- This backend is source code only. It has **not** been deployed to a Cloudflare account.
- No D1 database, R2 bucket, Worker secrets, APK object, or public backend URL has been configured.
- The website must not advertise automatic payment verification or active protected downloads yet.
- Consumer distribution must remain paused until the Google Gemini API eligibility question is resolved and the final APK is approved for distribution.
- A phone-friendly owner dashboard source is included at `/admin/`. It asks for the Worker URL and admin token at runtime; the token is held only in page memory and is not written to browser storage. It is still only a UI until the Worker is deployed. Do not expose the admin token in website JavaScript or GitHub.

## Cloudflare setup (requires the owner's account)
1. Create a Cloudflare account and a Worker named `aira-secure-delivery`.
2. Create a D1 database named `aira-orders`; run `schema.sql` in its console.
3. Create a **private** R2 bucket named `aira-private-releases`.
4. Upload the final signed APK to R2 with the exact object key `releases/aira-latest.apk`.
5. Copy `wrangler.toml.example` to `wrangler.toml`, replace the D1 database ID, and configure the D1 and R2 bindings in the Worker.
6. Add a Worker secret named `ADMIN_TOKEN` with a randomly generated value of at least 32 characters. Never commit it.
7. Deploy the Worker and test `GET /health`. Keep the Worker URL private until all tests pass.
8. Add rate limiting/WAF rules in Cloudflare before public use.

## Owner dashboard

Open `https://alamin999bd.github.io/AIRA-AI-Website/admin/` after deploying the Worker. Enter the Worker URL and `ADMIN_TOKEN` privately. The dashboard supports listing orders, creating pending orders after payment verification, approving or rejecting pending orders, and displaying the one-time link after approval. Do not share the dashboard URL as if it were secret; access is controlled by the backend token.\n\n## Private admin API
All admin requests require `Authorization: Bearer $ADMIN_TOKEN`. Never place this token in frontend code, a public repository, screenshots, or a public link.

Create an order after manually confirming the buyer's payment:
```http
POST /admin/orders
Authorization: Bearer <ADMIN_TOKEN>
```

List recent orders:
```http
GET /admin/orders
Authorization: Bearer <ADMIN_TOKEN>
```

Approve a verified pending order:
```http
POST /admin/orders/<ORDER_ID>/approve
Authorization: Bearer <ADMIN_TOKEN>
```

The approval response contains a one-time download URL. Send it privately to the buyer or add a secure account/order page later. The URL expires after 24 hours and is invalidated after the first successful download.

## Before enabling the website download button
- Deploy and security-test the Worker.
- Confirm the D1 schema and private R2 object.
- Confirm the published owner dashboard at `/admin/` is reachable and keep the admin token private.
- Verify the signed APK checksum and release metadata.
- Test pending, rejected, duplicate, expired, reused and concurrent download attempts.
- Update the privacy policy and publish a clear support/refund policy.
- Resolve AI-provider terms and distribution eligibility.

## Security caveats
This is a first backend scaffold, not a completed payment system or a security certification. Admin API requests must be made only from a trusted private environment. Add Cloudflare rate limiting and monitor logs. The one-time token is a bearer credential: treat it like a password and send it only to the verified buyer.
