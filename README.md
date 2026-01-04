# FacePay: Biometric Payments on Solana

A frictionless POS terminal using Lazorkit Passkeys.
This project demonstrates a "Gasless / Keyless" payment flow where users pay with FaceID/TouchID.

## Features

- **Biometric Login:** No seed phrases. Login with FaceID (Passkeys).
- **Gasless Transactions:** Uses Lazorkit Paymaster to sponsor gas fees.
- **One-Click Payment:** "Pay with FaceID" connects, signs, and sends in one flow.
- **Sleek UI:** Modern "Dark Mode" Coffee Shop POS terminal design.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + Framer Motion
- **Blockchain:** Solana (Devnet)
- **SDK:** Lazorkit (`@lazorkit/wallet`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Important Note on Passkeys

Passkeys (WebAuthn) require a secure context (**HTTPS**).
- They **will not work** on `http://localhost` in Safari.
- They **might work** in Chrome on `localhost`.
- For the best experience, deploy to Vercel/Netlify to get an HTTPS domain.

## License

MIT