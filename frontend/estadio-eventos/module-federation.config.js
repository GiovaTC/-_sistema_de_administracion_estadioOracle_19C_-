
const {
  shareAll
} = require('@angular-architects/module-federation/webpack');

module.exports = {
  name: 'eventos',

  filename: 'remoteEntry.js',

  exposes: {
    './Module': './src/app/remote-entry/entry.module.ts'
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    })
  }
};
