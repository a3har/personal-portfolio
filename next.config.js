module.exports = {
  env: {
    // Empty photo slots in the timeline show while working on the site and on
    // Vercel previews, never on the live site.
    SHOW_PHOTO_PLACEHOLDERS: String(
      process.env.NODE_ENV === "development" ||
        process.env.VERCEL_ENV === "preview"
    ),
  },
  images: {
    domains: [
      "i.scdn.co", // Spotify Album Art
      "pbs.twimg.com", // Twitter Profile Picture
      "api.microlink.io", // Microlink Image Preview
    ],
  },
  webpack: (config, { dev, isServer }) => {
    if (isServer) {
      require("./scripts/generate-sitemap");
    }
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};
