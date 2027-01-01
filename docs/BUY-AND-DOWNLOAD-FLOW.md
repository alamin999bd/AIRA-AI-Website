# AIRA AI — Buy and Download Flow

## Approved commercial settings
- Offer price: BDT 1,000
- Reference price: BDT 1,450
- Savings shown: BDT 450
- Intended manual payment channel: Nagad
- Nagad Merchant Gateway: not available yet

## Safe launch mode: manual payment review
1. Buyer opens the Buy AIRA AI page and sees the offer price and a clear explanation that payment is reviewed manually.
2. The page displays the owner's verified Nagad payment number only after the owner supplies and approves that number for public display.
3. Buyer submits an order form containing name, contact email or phone, Nagad sender number, Nagad transaction ID, and order reference.
4. The order is stored in a private backend or private admin inbox. Do not put order records, payment credentials, or secrets in the public website repository.
5. Admin checks the transaction in the official Nagad app/account and manually marks the order paid.
6. Only after approval does the system issue a unique, time-limited download link to the verified buyer.
7. Pending, rejected, duplicate, or unverifiable transactions receive no APK link.

## Security requirements
- Never ask for or store a Nagad PIN or OTP.
- Never trust a buyer-submitted transaction ID as proof of payment.
- Do not expose APK download URLs before admin approval.
- Do not store payment submissions in public GitHub Pages, client-side JavaScript, URL query strings, or public repository files.
- Use HTTPS, server-side validation, rate limiting, admin authentication, audit logs, and one-time or expiring download tokens.
- When Nagad Merchant Gateway is obtained, replace manual review with server-to-server payment initiation and verification using official provider documentation. Keep merchant secrets server-side only.

## Required before implementation can go live
- Owner-approved public Nagad receiving number.
- Private backend and secure admin approval mechanism.
- Final signed Release APK and its verified checksum/version metadata.
- Owner confirmation of the buyer delivery email/contact workflow.
- Privacy notice covering order and payment-reference data collection, retention, access, and deletion.

## Current limitation
GitHub Pages is static hosting. It cannot securely verify Nagad payments, maintain private orders, or protect download tokens by itself. A backend service is required. Until it exists, the website must not claim that payment or automatic delivery is operational.
