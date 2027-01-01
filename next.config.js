const { PHASE_PRODUCTION_BUILD } = require("next/constants");

// The one place the site's address is set. To move the site to a new domain,
// set DOMAIN in the hosting settings (for example "example.com") and redeploy.
const DOMAIN = process.env.DOMAIN || "a3har.com";

const nextConfig = {
  env: { DOMAIN },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.scdn.co" }, // Spotify Album Art
      { protocol: "https", hostname: "pbs.twimg.com" }, // Twitter Profile Picture
      { protocol: "https", hostname: "api.microlink.io" }, // Microlink Image Preview
    ],
    qualities: [50, 75],
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

module.exports = async (phase) => {
  if (phase === PHASE_PRODUCTION_BUILD) {
    await require("./scripts/generate-sitemap")(DOMAIN);
  }
  return nextConfig;
};
