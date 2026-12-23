import React, { useState, useRef, useEffect } from 'react';
import { IoPause, IoPlay, IoPlayBack, IoPlayForward, IoVolumeHigh, IoVolumeLow, IoVolumeMute } from 'react-icons/io5';
import { playlistData, Track } from '../../data/music';

export const MusicBoxWindow: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(() => playlistData[0]?.duration || 202);
  const [volume, setVolume] = useState(() => {
    const saved = localStorage.getItem('bhoomi_music_volume');
    return saved !== null ? parseFloat(saved) : 0.6;
  });
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack: Track = playlistData[currentTrackIndex] || playlistData[0];

  useEffect(() => {
    localStorage.setItem('bhoomi_music_volume', volume.toString());
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Synchronize audio source when track changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      setHasError(false);
      setCurrentTime(0);
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setHasError(false);
      }).catch((e) => {
        console.warn('Playback blocked or file issue:', e);
        setHasError(true);
        setIsPlaying(false);
      });
    }
  };

  const handleNext = () => {
    if (playlistData.length <= 1) {
      // With single track: restart track from 0:00
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        if (isPlaying) {
          audioRef.current.play().catch(() => {});
        }
      }
      setCurrentTime(0);
    } else {
      setCurrentTrackIndex((prev) => (prev + 1) % playlistData.length);
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    if (playlistData.length <= 1) {
      // With single track: restart track from 0:00
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        if (isPlaying) {
          audioRef.current.play().catch(() => {});
        }
      }
      setCurrentTime(0);
    } else {
      setCurrentTrackIndex((prev) => (prev - 1 + playlistData.length) % playlistData.length);
      setIsPlaying(true);
    }
  };

  const handleEnded = () => {
    if (playlistData.length <= 1) {
      // Loop track continuously when finished
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
      setCurrentTime(0);
    } else {
      handleNext();
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const shownVolume = isMuted ? 0 : volume;

  return (
    <div className="music-haze relative h-full min-h-[520px] overflow-hidden text-white flex flex-col items-center justify-center px-8 py-6">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        loop={playlistData.length <= 1}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onCanPlay={() => setHasError(false)}
        onEnded={handleEnded}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      {/* Sleeve with the record sliding out while it plays */}
      <div className={`relative w-52 h-52 transition-transform duration-700 ease-out ${isPlaying ? '-translate-x-9' : ''}`}>
        <div
          aria-hidden="true"
          className={`absolute inset-y-2 right-2 w-48 transition-transform duration-700 ease-out ${isPlaying ? 'translate-x-[84px]' : 'translate-x-0'}`}
        >
          <div className="vinyl w-48 h-48 rounded-full grid place-items-center" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}>
            <div className="w-16 h-16 rounded-full bg-[#B79BE8] grid place-items-center">
              <span className="w-2 h-2 rounded-full bg-[#141018]" />
            </div>
          </div>
        </div>
        <div className="sleeve relative w-full h-full rounded-lg overflow-hidden shadow-[0_18px_40px_-8px_rgba(0,0,0,0.6)] flex items-end p-4">
          <span className="font-serif italic text-[30px] leading-[0.95]">{currentTrack.title}</span>
        </div>
      </div>

      <div className="mt-7 w-full max-w-[320px]">
        <h3 className="text-[20px] leading-tight font-bold truncate">{currentTrack.title}</h3>
        <p className="text-[15px] text-white/75 truncate">{currentTrack.artist}</p>

        <input
          type="range"
          min="0"
          max={duration || 202}
          step="0.1"
          value={currentTime}
          onChange={handleSeek}
          aria-label="Song position"
          className="mac-range mac-range-light mt-4"
          style={{ '--fill': `${(currentTime / (duration || 202)) * 100}%` } as React.CSSProperties}
        />
        <div className="mt-1 flex justify-between text-[11px] tabular-nums text-white/75">
          <span>{formatTime(currentTime)}</span>
          <span>-{formatTime(duration - currentTime)}</span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-8">
          <button onClick={handlePrev} aria-label="Previous or restart" title="Previous or restart" className="p-2 hover:opacity-75">
            <IoPlayBack className="w-7 h-7" />
          </button>
          <button onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'} title={isPlaying ? 'Pause' : 'Play'} className="p-1 hover:opacity-80 active:scale-90 transition-transform">
            {isPlaying ? <IoPause className="w-11 h-11" /> : <IoPlay className="w-11 h-11" />}
          </button>
          <button onClick={handleNext} aria-label="Next or restart" title="Next or restart" className="p-2 hover:opacity-75">
            <IoPlayForward className="w-7 h-7" />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-3 text-white/80">
          <button onClick={() => setIsMuted(!isMuted)} aria-label={isMuted ? 'Unmute' : 'Mute'} title={isMuted ? 'Unmute' : 'Mute'}>
            {shownVolume === 0 ? <IoVolumeMute className="w-5 h-5" /> : <IoVolumeLow className="w-5 h-5" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={shownVolume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            aria-label="Volume"
            className="mac-range mac-range-light"
            style={{ '--fill': `${shownVolume * 100}%` } as React.CSSProperties}
          />
          <IoVolumeHigh className="w-5 h-5 flex-shrink-0" />
        </div>

        {hasError && <p role="alert" className="mt-4 text-center text-[13px]">This song didn’t load. Press play to try again.</p>}

        {playlistData.length > 1 && (
          <ul className="mt-4 border-t border-white/20">
            {playlistData.map((track, idx) => (
              <li key={track.id}>
                <button
                  onClick={() => {
                    if (currentTrackIndex === idx) {
                      togglePlay();
                    } else {
                      setCurrentTrackIndex(idx);
                      setIsPlaying(true);
                    }
                  }}
                  className={`w-full py-2 flex justify-between text-[13px] ${currentTrackIndex === idx ? 'font-semibold' : 'text-white/75'}`}
                >
                  <span className="truncate">{track.title}</span>
                  <span className="tabular-nums">{track.durationFormatted}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
