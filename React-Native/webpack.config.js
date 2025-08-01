const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);
  
  // Add alias for problematic packages
  config.resolve.alias = {
    ...config.resolve.alias,
    'react-native-pell-rich-editor': false,
  };
  
  // Add fallback for Node.js modules
  config.resolve.fallback = {
    ...config.resolve.fallback,
    "crypto": false,
    "stream": false,
    "util": false,
    "url": false,
    "buffer": false,
    "querystring": false,
    "path": false,
    "fs": false,
    "net": false,
    "tls": false,
    "child_process": false,
  };
  
  return config;
};
