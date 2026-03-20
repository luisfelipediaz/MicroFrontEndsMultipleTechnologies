const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack')

const mfConfig = withModuleFederationPlugin({
  name: 'mfTeam',

  // Expose the mount/unmount lifecycle functions
  exposes: {
    './App': './src/mount.ts',
  },

  // Share Angular singletons to avoid duplicate instances
  shared: {
    ...shareAll({ singleton: true, strictVersion: false, requiredVersion: 'auto' }),
  },
})

mfConfig.output = {
  ...mfConfig.output,
  publicPath: 'auto',
  library: { type: 'module' },
}

mfConfig.experiments = {
  ...mfConfig.experiments,
  outputModule: true,
}

mfConfig.devServer = {
  ...mfConfig.devServer,
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
}

module.exports = mfConfig
