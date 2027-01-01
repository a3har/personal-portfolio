import Image from "next/image";
import useSWR from "swr";

import fetcher from "@/lib/fetcher";

const TRACK_COUNT = 5;

const Cover = ({ src, size }) => (
  <div
    className="flex-shrink-0 overflow-hidden bg-gray-100 rounded dark:bg-gray-800"
    style={{ width: size, height: size }}
  >
    {src && <Image src={src} width={size} height={size} alt="" />}
  </div>
);

const Bars = () => (
  <span className="playing-bars" aria-hidden="true">
    <span />
    <span />
    <span />
  </span>
);

const TrackLink = ({ href, children }) => (
  <a
    className="block font-medium text-gray-900 truncate dark:text-gray-100 hover:underline"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
);

const Message = ({ children }) => (
  <p className="text-gray-600 dark:text-gray-400">{children}</p>
);

export default function Listening() {
  const { data: current } = useSWR("/api/now-playing", fetcher);
  const { data: top, error } = useSWR("/api/top-tracks", fetcher);
  const tracks = top?.tracks?.slice(0, TRACK_COUNT);

  return (
    <div className="w-full">
      {current?.isPlaying && current.songUrl && (
        <div className="flex items-center p-4 mb-8 border border-gray-200 rounded dark:border-gray-800">
          <Cover src={current.albumImageUrl} size={72} />
          <div className="flex-1 min-w-0 ml-4">
            <p className="flex items-center mb-1 text-sm text-green-700 dark:text-green-400">
              <Bars />
              Playing right now
            </p>
            <TrackLink href={current.songUrl}>{current.title}</TrackLink>
            <p className="text-gray-600 truncate dark:text-gray-400">
              {current.artist}
            </p>
          </div>
        </div>
      )}

      {tracks?.length > 0 && (
        <>
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            What I’ve had on repeat for the last four weeks, straight from
            Spotify.
          </p>
          <ol>
            {tracks.map((track) => (
              <li key={track.songUrl} className="flex items-center py-2">
                <Cover src={track.albumImageUrl} size={48} />
                <div className="flex-1 min-w-0 ml-4">
                  <TrackLink href={track.songUrl}>{track.title}</TrackLink>
                  <p className="text-sm text-gray-600 truncate dark:text-gray-400">
                    {track.artist}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      {!top && !error && <Message>Asking Spotify…</Message>}
      {error && (
        <Message>Spotify isn’t answering right now. Try again later.</Message>
      )}
      {top && !tracks?.length && (
        <Message>Nothing on repeat this month.</Message>
      )}
    </div>
  );
}
