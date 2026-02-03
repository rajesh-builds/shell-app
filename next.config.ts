const NextFederationPlugin = require("@module-federation/nextjs-mf");

module.exports = {
  webpack(config: any) {
    config.plugins.push(
      new NextFederationPlugin({
        name: "shell",
        remotes: {
          auth: "auth@http://localhost:3001/remoteEntry.js",
          dashboard: "dashboard@http://localhost:3002/remoteEntry.js",
        },
        shared: {
          react: { singleton: true },
          "react-dom": { singleton: true },
        },
      }),
    );
    return config;
  },
};
