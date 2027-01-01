# AIRA AI — Buyer Contact, Manual Payment Review and Delivery

## Current commercial display
- Offer price: BDT 1,000
- Reference price: BDT 1,450
- Contact before payment: WhatsApp, Telegram or email
- Payment methods: bKash, Nagad, or another method explicitly confirmed by the owner.
- No public receiving number is published.

## Buyer journey without a backend
1. Buyer reviews AIRA AI details and price on the website.
2. Buyer contacts the owner privately through WhatsApp, Telegram or email.
3. Owner confirms availability, final price and payment instructions privately.
4. Buyer pays using the agreed method and privately sends the transaction ID and payment screenshot.
5. Owner checks the actual receiving account. A screenshot or transaction ID alone is not proof.
6. After payment is confirmed and distribution is cleared, the owner sends the official signed APK directly to the buyer through the agreed private channel.
7. Unverified, duplicate or rejected payments receive no APK.

## Security and privacy
- The website does not collect payment details, screenshots, PINs, OTPs or banking credentials.
- Never publish a payment receiving number unless the owner deliberately chooses to do so.
- Never put the APK download URL or private repository credentials in public website code.
- Keep the source APK repository private.
- Do not claim that payment is automatically verified or that a website download unlocks automatically.
- The owner must verify payment in the receiving account before sending the APK.

## Implementation status
- GitHub Pages remains a static website.
- Cloudflare Workers, D1, R2, the Worker deployment workflow and the web admin dashboard are not used.
- There is no automated order database, payment verification or protected download endpoint.
- Delivery is manual: the owner verifies payment and privately sends the final APK.
- The website download control must remain unavailable until a genuinely public distribution link is intentionally configured and approved.

## Important release checks
1. Resolve Google Gemini API eligibility and distribution terms before consumer sales.
2. Verify the final signed Release APK, version, size and checksum.
3. Test installation and core features on a real Android phone.
4. Publish accurate privacy, terms, support and refund information before taking orders.
