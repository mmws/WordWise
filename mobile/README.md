# WordWise — Mobile

The React Native client for WordWise, built with [Expo](https://expo.dev) (SDK 57) and
[Expo Router](https://docs.expo.dev/router/introduction/).

The existing Vite web app at the repo root is untouched — the two clients live side by side and
share their platform-agnostic domain logic.

## Run

```bash
cd mobile
npm install
npm start
```

Then press `i` for the iOS simulator, `a` for Android, or `w` for the browser. To run on a physical
device, install **Expo Go** and scan the QR code printed in the terminal.

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm start`         | Start the Expo dev server             |
| `npm run ios`       | Start and open the iOS simulator      |
| `npm run android`   | Start and open an Android emulator    |
| `npm run web`       | Start and open the browser            |
| `npm run typecheck` | `tsc --noEmit` over app + shared code |
| `npm run lint`      | `expo lint`                           |

## Sharing code with the web app

Platform-agnostic modules from the web app are imported through the `@shared/*` alias:

```ts
import { HAWKINS_LEVELS, getLevelForScore } from '@shared/hawkins';
import type { Analysis, Neologism } from '@shared/types';
```

This is wired in two places, and both are needed:

- `tsconfig.json` — the `@shared/*` path mapping, which Metro also reads for resolution.
- `metro.config.js` — `watchFolders`, since Metro only bundles files it watches and `../src` sits
  outside this project root.

Only genuinely portable modules are shared. These are safe:

| Module              | Contents                                     |
| ------------------- | -------------------------------------------- |
| `@shared/types`     | Domain types                                  |
| `@shared/hawkins`   | Map of Consciousness levels and helpers       |
| `@shared/data/*`    | Etymology, neologism, wisdom and demo banks   |

The rest of `../src` is **not** importable here — `services/` reads Vite's `import.meta.env`,
`utils/` uses jsPDF and canvas, and `pages/`/`components/` are DOM React with Tailwind classes.
`tsconfig.json` deliberately narrows the shared slice so `tsc` catches an accidental import of one
of those.

`metro.config.js` also pins module resolution to `mobile/node_modules`. The repo root has its own
`node_modules` with React 18 for the web app, and without that pin Metro would walk up and pull it
into the native bundle, producing a duplicate-React "invalid hook call" at runtime. `expo-doctor`
flags the `disableHierarchicalLookup` override for that reason — the warning is expected.

## Layout

```
mobile/
├── src/app/            # Expo Router routes (file-based)
│   ├── _layout.tsx     # Root layout: dark theme + tabs
│   ├── index.tsx       # Home
│   └── scale.tsx       # Hawkins scale, rendered from @shared/hawkins
├── src/components/     # Themed primitives and the tab bar
├── src/constants/      # WordWise palette, mirrored from tailwind.config.js
└── metro.config.js     # Shared-code + resolution wiring
```

## Status

This is the app shell: navigation, theming and the shared-code bridge are in place and verified
against iOS, Android and web bundles. Check-in, analysis, lexicon and progress screens are not
ported yet — they currently exist only on the web client.

Note that the Anthropic calls in `src/services/` are browser-only and read `import.meta.env`. Porting
them will need an Expo-compatible config source (`expo-constants` / `EXPO_PUBLIC_*` env vars) rather
than a direct reuse.
