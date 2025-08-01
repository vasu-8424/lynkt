const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add resolver configuration for web platform
config.resolver.platforms = ['ios', 'android', 'web'];

// Add platform-specific module resolution
config.resolver.platformExtensions = ['web.tsx', 'web.ts', 'web.js', 'tsx', 'ts', 'js'];

// Handle specific packages that might cause issues with web
config.resolver.resolverMainFields = ['browser', 'main'];

module.exports = config;
