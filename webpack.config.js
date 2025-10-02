const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("./package.json").dependencies;

module.exports = {
  entry: "./src/index.tsx", 
  mode: "development",
  devServer: {
  port: 3001,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization"
  }
},
  output: {
    publicPath: "auto",
    clean: true
  },
  resolve: {
      alias: {
      "@mui/material": path.resolve(__dirname, "node_modules/@mui/material"), // 👈 force root
      "@emotion/react": path.resolve(__dirname, "node_modules/@emotion/react"),
      "@emotion/styled": path.resolve(__dirname, "node_modules/@emotion/styled"),
    },
    extensions: [".tsx", ".ts", ".js"]
  },
  module: {
    rules: [
      { test: /\.tsx?$/, exclude: /node_modules/, use: "ts-loader" }
    ]
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "authApp",
      filename: "remoteEntry.js",
      remotes: {
  host: `promise new Promise(resolve => {
    const remoteUrl = "http://localhost:3000/remoteEntry.js";
    const script = document.createElement("script");
    script.src = remoteUrl;
    script.type = "text/javascript";
    script.async = true;

    script.onload = () => {
     
      // @ts-ignore
      resolve(window.host);
    };

    script.onerror = () => {
      console.warn("⚠️ Host remote not available, running standalone");

      // Provide a fake remote container instead of rejecting
      const fallback = {
        get: (module) => {
          console.warn(\`[MF] Tried to load remote module: \${module}, but host is unavailable.\`);
          return () => Promise.resolve(() => {
            throw new Error(\`Remote module "\${module}" is not available in standalone mode.\`);
          });
        },
        init: () => {}
      };

      resolve(fallback);
    };

    document.head.appendChild(script);
  })`
}
,
      exposes: {
        "./Login": "./src/pages/Login",
        "./UserProfile": "./src/pages/UserProfile",
         "./pluginMeta": "./src/pluginMeta",
      },
     shared: {
    react: { singleton: true, requiredVersion: deps.react },
    "react-dom": { singleton: true, requiredVersion: deps["react-dom"] },
    "react-router-dom": { singleton: true, requiredVersion: deps["react-router-dom"] },
    "@reduxjs/toolkit": { singleton: true, requiredVersion: deps["@reduxjs/toolkit"] },
    "react-redux": { singleton: true, requiredVersion: deps["react-redux"] },
    "@mui/material": { singleton: true, requiredVersion: deps["@mui/material"] },
    "@emotion/react": { singleton: true, requiredVersion: deps["@emotion/react"] },
    "@emotion/styled": { singleton: true, requiredVersion: deps["@emotion/styled"] },
  },
      
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" })
  ]
};
