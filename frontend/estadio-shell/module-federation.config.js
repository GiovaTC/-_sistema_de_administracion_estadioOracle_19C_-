
const {
  shareAll
} = require('@angular-architects/module-federation/webpack');

module.exports = {
  name: 'estadioShell',

  remotes: {
    dashboard:
      'http://localhost:4201/remoteEntry.js',

    reservas:
      'http://localhost:4202/remoteEntry.js',

    eventos:
      'http://localhost:4203/remoteEntry.js',

    mantenimiento:
      'http://localhost:4204/remoteEntry.js'
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    })
  }
};
