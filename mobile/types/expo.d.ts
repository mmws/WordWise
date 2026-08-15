/// <reference types="expo/types" />

// Expo generates expo-env.d.ts on `expo start`, but it is gitignored — so a
// fresh clone running `npm run typecheck` would not have these declarations.
// Metro resolves CSS imports (real stylesheet on web, no-op on native).
declare module '*.css';
