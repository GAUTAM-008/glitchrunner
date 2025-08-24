import React, { useState, useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';

const MusicPlayer: React.FC = () => {
  const [musicUrl, setMusicUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<{
    title: string;
    artist: string;
    url: string;
  } | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handlePlayMusic = () => {
    if (!musicUrl.trim()) return;

    // For demo purposes, we'll simulate track metadata
    // In a real implementation, you'd parse Spotify/YouTube URLs and fetch metadata
    const trackInfo = {
      title: 'Retro Gaming Track',
      artist: 'Synthwave Artist',
      url: musicUrl
    };

    setCurrentTrack(trackInfo);
    
    if (audioRef.current) {
      audioRef.current.src = musicUrl;
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  const handleStopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = () => {
    if (!audioRef.current || !currentTrack) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  return (
    <Card className="bg-black/60 border-2 border-cyan-400 p-6 backdrop-blur-sm w-full max-w-md">
      <h3 className="text-xl font-mono text-cyan-400 mb-4 text-center">
        🎵 MUSIC SYSTEM
      </h3>
      
      <div className="space-y-4">
        {/* Music input */}
        <div className="flex space-x-2">
          <Input
            placeholder="Paste music URL..."
            value={musicUrl}
            onChange={(e) => setMusicUrl(e.target.value)}
            className="bg-black/50 border-cyan-600 text-cyan-300 font-mono text-sm flex-1"
          />
          <Button
            onClick={handlePlayMusic}
            className="bg-green-600 hover:bg-green-500 text-black font-mono px-4"
            disabled={!musicUrl.trim()}
          >
            LOAD
          </Button>
        </div>

        {/* Current track display */}
        {currentTrack && (
          <div className="bg-black/50 p-3 rounded border border-purple-500">
            <div className="text-purple-400 font-mono text-xs mb-1">NOW PLAYING:</div>
            <div className="text-white font-mono text-sm">{currentTrack.title}</div>
            <div className="text-gray-400 font-mono text-xs">{currentTrack.artist}</div>
          </div>
        )}

        {/* Controls */}
        {currentTrack && (
          <div className="flex justify-center space-x-2">
            <Button
              onClick={handleTogglePlay}
              className="bg-blue-600 hover:bg-blue-500 text-white font-mono px-6"
            >
              {isPlaying ? 'PAUSE' : 'PLAY'}
            </Button>
            <Button
              onClick={handleStopMusic}
              className="bg-red-600 hover:bg-red-500 text-white font-mono px-6"
            >
              STOP
            </Button>
          </div>
        )}

        {/* Sample tracks */}
        <div className="text-center">
          <p className="text-gray-400 font-mono text-xs mb-2">SAMPLE TRACKS:</p>
          <div className="space-y-1">
            <Button
              onClick={() => setMusicUrl('/sounds/background.mp3')}
              className="w-full bg-gray-700 hover:bg-gray-600 text-cyan-400 font-mono text-xs py-1"
            >
              &gt; Retro Background Track
            </Button>
          </div>
        </div>
      </div>

      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        loop
      />
    </Card>
  );
};

export default MusicPlayer;
