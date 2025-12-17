/** @type {import('react-native-worklets/plugin').PluginOptions} */
const workletsPluginOptions = {
  // Your custom options (if any)
};

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        extensions: [
          '.ios.js',
          '.android.js',
          '.js',
          '.jsx',
          '.json',
          '.ts',
          '.tsx',
        ],
        alias: {
          '@imageIndex': './src/assets/imageIndex',
          '@svgIndex': './src/assets/svgIndex',
          '@components': './src/components/componentsIndex',
          '@commonComponents': './src/components/common',
          '@card': './src/components/cardIndex',
          '@hooks': './src/hooks',
          '@navigation': './src/navigation',
          '@screenName': './src/navigation/screenName',
          '@screens': './src/screens',
          '@redux': './src/services/redux',
          '@api': './src/services/api',
          '@config': './src/services/config',
          '@theme': './src/theme',
          '@utility': './src/utility',
        },
      },
    ],
    ['react-native-worklets/plugin', workletsPluginOptions],
  ],
};
