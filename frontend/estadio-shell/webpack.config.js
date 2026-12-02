
const {
  withModuleFederationPlugin
} = require('@angular-architects/module-federation/webpack');

const mfConfig = require('./module-federation.config');

module.exports = withModuleFederationPlugin(mfConfig);

const webpack = require('webpack');

const ModuleFederationPlugin =
    webpack.container.ModuleFederationPlugin;

module.exports = {
    output: {
        uniqueName: 'estadioShell',
        publicPath: 'auto'
    },

    optimization: {
        runtimeChunk: false
    },

    plugins: [
        new ModuleFederationPlugin({
            name: 'estadioShell',

            remotes: {},

            shared: {
                '@angular/core': {
                    singleton: true,
                    strictVersion: true,
                    requiredVersion: 'auto'
                },

                '@angular/common': {
                    singleton: true,
                    strictVersion: true,
                    requiredVersion: 'auto'
                },

                '@angular/common/http': {
                    singleton: true,
                    strictVersion: true,
                    requiredVersion: 'auto'
                },

                '@angular/router': {
                    singleton: true,
                    strictVersion: true,
                    requiredVersion: 'auto'
                },

                'rxjs': {
                    singleton: true,
                    strictVersion: true,
                    requiredVersion: 'auto'
                }
            }
        })
    ]
};
