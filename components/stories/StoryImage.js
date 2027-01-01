export default function StoryImage({ src, alt, caption }) {
  return (
    <figure className="my-4">
      <img
        src={src}
        alt={alt}
        className="w-full border border-gray-200 rounded dark:border-gray-800"
      />
      <figcaption className="mt-2 text-sm text-gray-500">{caption}</figcaption>
    </figure>
  );
}
