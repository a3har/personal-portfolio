module.exports = {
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
