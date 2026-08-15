# WordWise — Setup Guide

> "Understand the roots of how you feel. Forge the words to become who you're meant to be."

## Quick Start

### 1. Install dependencies
```bash
cd WordWise
npm install
```

### 2. Add your API key
```bash
cp .env.example .env
# Edit .env and add your Anthropic API key
```

Or skip this — you can add the key inside the app under **Settings**.

Get an API key at: https://console.anthropic.com

### 3. Run
```bash
npm run dev
```

Open http://localhost:5173

---

## What You Get

- **Daily Check-In** — Describe what's alive in your world, calibrate your state on the Hawkins scale
- **Etymology Analysis** — Deep roots of the words you used, revealing hidden assumptions
- **Hawkins Calibration** — Maps your state to the Map of Consciousness (Power vs. Force)
- **Neologism Generation** — Claude creates 3 new words tailored to your shift
- **Mantras** — Rhythmic, memorable phrases to install new patterns
- **Wisdom Library** — Matched myths, fables, and philosophy
- **Lexicon of Power** — Save and collect your forged words
- **Progress Tracking** — Visualize your consciousness curve over time

## Mobile App (React Native + Expo)

The Expo app lives in `mobile/` as a separate package, so it doesn't interfere
with the Vite web build.

```bash
cd mobile
npm install
npm start          # Metro bundler + QR code for Expo Go
```

Then scan the QR code with **Expo Go** (iOS/Android), or:

```bash
npm run android    # Android emulator/device
npm run ios        # iOS simulator (macOS only)
npm run web        # React Native Web in the browser
```

The mobile app is currently a starter shell — the WordWise features still live
in the web app under `src/`.

## Stack

### Web
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Recharts (progress charts)
- Claude claude-opus-4-6 (via Anthropic API)

### Mobile
- Expo SDK 57
- React Native 0.86
- React 19 + TypeScript

## Cost

Each analysis uses ~1,500–2,000 tokens. With claude-opus-4-6:
- ~$0.015–0.030 per check-in
- A month of daily check-ins ≈ $0.50–$1.00

## Build for Production

```bash
npm run build
npm run preview
```
