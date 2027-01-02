// Two pictures side by side. On a phone they stack.
export default function StoryImagePair({ children }) {
  return <div className="grid sm:grid-cols-2 sm:gap-4">{children}</div>;
}
