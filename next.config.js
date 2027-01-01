// The one place the site's address is set. To move the site to a new domain,
// set DOMAIN in the hosting settings (for example "example.com") and redeploy.
const DOMAIN = process.env.DOMAIN || "a3har.com";

module.exports = {
  env: { DOMAIN },
  images: {
    domains: [
      "i.scdn.co", // Spotify Album Art
      "pbs.twimg.com", // Twitter Profile Picture
      "api.microlink.io", // Microlink Image Preview
    ],
  },
  webpack: (config, { dev, isServer }) => {
    if (isServer) {
      require("./scripts/generate-sitemap")(DOMAIN);
    }
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};
