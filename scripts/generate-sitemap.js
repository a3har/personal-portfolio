const fs = require("fs");

const globby = require("globby");
const matter = require("gray-matter");
const prettier = require("prettier");

module.exports = async function generateSitemap(domain) {
  const prettierConfig = await prettier.resolveConfig("./.prettierrc.js");
  const pages = await globby([
    "pages/*.js",
    "data/**/*.mdx",
    "!pages/_*.js",
    "!pages/api",
  ]);

  const sitemap = `
        <?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            ${pages
              .filter(
                (page) =>
                  !page.endsWith(".mdx") || !matter.read(page).data.draft
              )
              .map((page) => {
                const path = page
                  .replace("pages", "")
                  .replace("data", "")
                  .replace(".js", "")
                  .replace(".mdx", "");
                const route = path === "/index" ? "" : path;

                return `
                        <url>
                            <loc>${`https://${domain}${route}`}</loc>
                        </url>
                    `;
              })
              .join("")}
        </urlset>
    `;

  const formatted = prettier.format(sitemap, {
    ...prettierConfig,
    parser: "html",
  });

  // eslint-disable-next-line no-sync
  fs.writeFileSync("public/sitemap.xml", formatted);
  // eslint-disable-next-line no-sync
  fs.writeFileSync(
    "public/robots.txt",
    `User-agent: *\nSitemap: https://${domain}/sitemap.xml\n`
  );
};
