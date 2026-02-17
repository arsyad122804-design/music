'use client';

import Image from 'next/image';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

interface PlaylistProps {
  playlist: Track[];
  currentTrack: number;
  setCurrentTrack: (index: number) => void;
  isPlaying: boolean;
}

export default function Playlist({
  playlist,
  currentTrack,
  setCurrentTrack,
  isPlaying
}: PlaylistProps) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl">
      <h3 className="text-2xl font-bold mb-4">Playlist</h3>
      
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {playlist.map((track, index) => (
          <div
            key={track.id}
            onClick={() => setCurrentTrack(index)}
            className={`flex items-center gap-4 p-3 rounded-lg cursor-pointer transition ${
              currentTrack === index
                ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-purple-400'
                : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={track.cover}
                alt={track.title}
                fill
                className="object-cover"
                unoptimized
              />
              {currentTrack === index && isPlaying && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-white animate-pulse"></div>
                    <div className="w-1 h-4 bg-white animate-pulse delay-75"></div>
                    <div className="w-1 h-4 bg-white animate-pulse delay-150"></div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold truncate">{track.title}</h4>
              <p className="text-sm text-gray-300 truncate">{track.artist}</p>
            </div>

            <div className="text-gray-400">
              {currentTrack === index && (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
