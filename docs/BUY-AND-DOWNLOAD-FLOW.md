# AIRA AI — Buyer Contact, Payment Review and Download Flow

## Current commercial display
- Offer price: BDT 1,000
- Reference price: BDT 1,450
- Displayed saving: BDT 450
- Contact before payment: WhatsApp, Telegram or email
- Payment methods: bKash, Nagad, or another method explicitly confirmed by the owner for that order
- No public receiving number is published or assumed.

## Intended buyer journey
1. Buyer opens the AIRA AI website and reviews the product information, price and current availability notice.
2. Buyer contacts the owner privately through one of the published channels:
   - WhatsApp: +8801611983452
   - Telegram: @unknownperson999999
   - Email: mdalamin6757189000@gmail.com
3. The owner replies with availability, final price and the specific verified payment method/details for that buyer. The buyer must not send money to an unverified number or account.
4. Buyer pays through the confirmed bKash, Nagad or other app.
5. Buyer sends the transaction ID and payment screenshot privately to the owner through the agreed contact channel. The website must never request a payment PIN or OTP.
6. The owner checks the transaction in the official receiving account and approves or rejects it. A screenshot or transaction ID alone is not proof of payment.
7. After approval, and only after the app is cleared for distribution, the buyer receives access to the official website download. The preferred final experience is a unique, time-limited download link issued by a secure backend and then opened from the website.
8. Pending, rejected, duplicate or unverifiable payments receive no download access.

## Security and privacy requirements
- Never ask for, collect, or store a payment PIN, OTP, password or banking login.
- Never trust a buyer-submitted transaction ID or screenshot without checking the receiving account.
- Do not expose the APK URL publicly before the order is approved.
- Do not store buyer details or payment evidence in public GitHub Pages, client-side JavaScript, URL query strings, or public repository files.
- Use HTTPS, server-side validation, rate limiting, admin authentication, audit logs, retention/deletion rules, and one-time or expiring download tokens.
- Keep merchant/API credentials server-side only. Use official provider APIs and documentation if automated payment verification is introduced.
- Update the Privacy Policy before collecting buyer name, contact details, sender number, transaction reference or payment evidence in a backend.

## Current implementation status
- The website provides WhatsApp, Telegram and email contact links.
- The pricing copy describes the buyer contacting the owner first, paying only through a method confirmed by the owner, and sending transaction details privately for manual review.
- The website is static GitHub Pages. It cannot securely receive private order submissions, verify payments, store admin approvals, or unlock a protected download by itself.
- No secure payment-verification/download backend is currently connected. Therefore the site must not claim that payment verification or automatic download unlocking is live.
- The public APK link remains disabled until the signed Release APK is verified, distribution is cleared, and a secure delivery method is available.

## Required before this flow can go live
1. Confirm that the intended AIRA distribution and AI-provider use comply with the applicable provider terms and laws.
2. Select and configure a private backend with authenticated owner/admin access.
3. Decide what buyer information is genuinely necessary and publish a matching privacy notice and retention policy.
4. Verify the final signed Release APK, version, file size and checksum.
5. Implement and test payment review, duplicate detection, approval/rejection, and expiring download access end-to-end.
6. Test the complete purchase journey on a phone before enabling sales.
