import Image from "next/image";

export default function Track(track) {
  return (
    <div className="flex flex-row items-center border-b border-gray-100 dark:border-gray-800 max-w-3xl w-full py-4">
      <p className="w-6 flex-shrink-0 text-sm font-bold text-gray-500">
        {track.ranking}
      </p>
      <div className="w-12 h-12 flex-shrink-0 overflow-hidden rounded bg-gray-100 dark:bg-gray-800">
        {track.albumImageUrl && (
          <Image src={track.albumImageUrl} width={48} height={48} alt="" />
        )}
      </div>
      <div className="flex-1 min-w-0 pl-4">
        <a
          className="block font-medium text-gray-900 dark:text-gray-100 truncate"
          href={track.songUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {track.title}
        </a>
        <p className="text-gray-500 truncate">{track.artist}</p>
      </div>
    </div>
  );
}
