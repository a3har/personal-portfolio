import { getAllFilesFrontMatter } from "@/lib/mdx";

// Project stories in reading order. A story marked `draft: true` shows while
// running the site locally but is left out of the production build.
export async function getStories() {
  const stories = await getAllFilesFrontMatter("projects");

  return stories
    .filter(({ draft }) => !draft || process.env.NODE_ENV !== "production")
    .sort((a, b) => a.order - b.order);
}
