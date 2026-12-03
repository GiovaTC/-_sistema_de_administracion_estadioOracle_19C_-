const {
  shareAll
} = require('@angular-architects/module-federation/webpack');

module.exports = {
  name: 'dashboard',

  exposes: {
     './Routes': './src/app/app.routes.ts'
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    })
  }
};