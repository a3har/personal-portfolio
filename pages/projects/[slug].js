import { MDXRemote } from "next-mdx-remote";

import { getFileBySlug } from "@/lib/mdx";
import { getStories } from "@/lib/stories";
import StoryLayout from "@/layouts/story";
import MDXComponents from "@/components/MDXComponents";

export default function Story({ mdxSource, frontMatter, next }) {
  return (
    <StoryLayout frontMatter={frontMatter} next={next}>
      <MDXRemote {...mdxSource} components={MDXComponents} />
    </StoryLayout>
  );
}

export async function getStaticPaths() {
  const stories = await getStories();

  return {
    paths: stories.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const story = await getFileBySlug("projects", params.slug);
  const stories = await getStories();
  const index = stories.findIndex(({ slug }) => slug === params.slug);
  const next = stories[(index + 1) % stories.length];

  return {
    props: {
      ...story,
      next:
        next.slug === params.slug
          ? null
          : { slug: next.slug, title: next.title },
    },
  };
}
