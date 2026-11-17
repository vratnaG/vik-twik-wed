module.exports = {
  apps: [
    {
      name: "vik-twik-wed",
      script: "./node_modules/.bin/serve",
      args: "-s dist -l tcp://0.0.0.0:3000",
      env_production: {
        NODE_ENV: "production",
      },
    },
  ],
};
