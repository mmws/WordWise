// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('node:path');

const projectRoot = __dirname;
// Platform-agnostic domain logic (types, Hawkins scale, wisdom/etymology banks)
// lives in the web app's src/ and is imported here via the "@shared/*" alias.
// Metro only bundles files it watches, so that folder has to be declared.
const sharedRoot = path.resolve(projectRoot, '..', 'src');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [sharedRoot];

// Resolve every dependency from mobile/node_modules so the web app's React 18
// tree at the repo root can never be pulled into the native bundle, which
// otherwise breaks with a duplicate-React "invalid hook call". This pair of
// settings is Expo's documented recipe for a nested project:
// https://docs.expo.dev/guides/monorepo/
// `expo-doctor` flags disableHierarchicalLookup as a non-default override —
// that warning is expected here and the override is deliberate.
config.resolver.nodeModulesPaths = [path.resolve(projectRoot, 'node_modules')];
config.resolver.disableHierarchicalLookup = true;

module.exports = config;
