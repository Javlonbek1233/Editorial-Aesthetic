import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Subtitles, Maximize, X, HelpCircle } from 'lucide-react';
import { MediaItem } from '../types';

interface TheaterPlayerProps {
  item: MediaItem;
  seasonEpisode?: { seasonNum: number; epNum: number; epTitle: string } | null;
  onClose: () => void;
}

export default function TheaterPlayer({ item, seasonEpisode, onClose }: TheaterPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [isShowingSplash, setIsShowingSplash] = useState(false);
  const [splashType, setSplashType] = useState<'play' | 'pause' | 'ff' | 'rw'>('play');

  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-hide controls when user is inactive
  const resetControlsTimeout = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  useEffect(() => {
    resetControlsTimeout();
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  const handleMouseMove = () => {
    resetControlsTimeout();
  };

  // Keyboard shortcut listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'k') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowRight' || e.key === 'l') {
        seekForward();
      } else if (e.key === 'ArrowLeft' || e.key === 'j') {
        seekBackward();
      } else if (e.key === 'm') {
        toggleMute();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [volume, isMuted, isPlaying]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
        triggerSplash('pause');
      } else {
        videoRef.current.play();
        setIsPlaying(true);
        triggerSplash('play');
      }
    }
  };

  const triggerSplash = (type: 'play' | 'pause' | 'ff' | 'rw') => {
    setSplashType(type);
    setIsShowingSplash(true);
    setTimeout(() => {
      setIsShowingSplash(false);
    }, 600);
  };

  const onTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleScrubChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const seekForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(videoRef.current.currentTime + 10, duration);
      triggerSplash('ff');
    }
  };

  const seekBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(videoRef.current.currentTime - 10, 0);
      triggerSplash('rw');
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      setIsMuted(nextMuted);
      videoRef.current.muted = nextMuted;
    }
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setShowSpeedMenu(false);
  };

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen();
      }
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '00:00';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const pad = (num: number) => num.toString().padStart(2, '0');
    if (hrs > 0) {
      return `${hrs}:${pad(mins)}:${pad(secs)}`;
    }
    return `${pad(mins)}:${pad(secs)}`;
  };

  return (
    <div
      ref={containerRef}
      id="theater-player-container"
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 bg-black flex flex-col justify-center items-center overflow-hidden cursor-none select-none"
      style={{ cursor: showControls ? 'default' : 'none' }}
    >
      {/* Immersive Responsive Ambient Backlight */}
      <div className="absolute inset-x-0 top-0 h-[25vh] bg-gradient-to-b from-amber-950/10 via-black/0 to-transparent blur-3xl pointer-events-none" />

      {/* Main Video core */}
      <video
        ref={videoRef}
        src={item.videoUrl}
        autoPlay={isPlaying}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        className="w-full max-h-screen object-contain relative z-10 animate-fade-in"
        onClick={togglePlay}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Floating Interactive Play/Pause/RW splash notifications */}
      <AnimatePresence>
        {isShowingSplash && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="absolute z-20 p-5 rounded-none bg-black/85 backdrop-blur-md border border-amber-500/20 text-amber-500 pointer-events-none"
          >
            {splashType === 'play' && <Play className="w-10 h-10 fill-current text-amber-500" />}
            {splashType === 'pause' && <Pause className="w-10 h-10 fill-current text-amber-500" />}
            {splashType === 'ff' && <RotateCw className="w-10 h-10 text-amber-500" />}
            {splashType === 'rw' && <RotateCcw className="w-10 h-10 text-amber-500" />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Subtitles display */}
      {showSubtitles && isPlaying && (
        <div className="absolute bottom-24 sm:bottom-32 left-1/2 -translate-x-1/2 z-20 text-center px-6 py-2.5 bg-black/90 rounded-none border border-white/10 shadow-2xl max-w-lg">
          <p className="text-sm text-white/95 font-sans font-light tracking-wide">
            [Narrator]: Cinematic loop currently playing. Feel the immersive atmosphere.
          </p>
        </div>
      )}

      {/* UI Top Header with Back button and Titles */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-b from-black/95 via-black/50 to-transparent z-30 flex items-center justify-between pointer-events-auto"
          >
            <div className="flex items-center gap-4">
              <button
                id="player-back-btn"
                onClick={onClose}
                className="p-2 sm:p-3 bg-black border border-white/10 hover:bg-white hover:text-black hover:border-white transition rounded-none text-white cursor-pointer"
                title="Go Back (Esc)"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <div>
                <span className="text-[9px] font-mono text-amber-500 font-bold uppercase tracking-widest block mb-0.5">
                  NOW STREAMING
                </span>
                <h2 className="text-md sm:text-xl font-serif italic text-white font-light tracking-tight leading-tight">
                  {item.title}{' '}
                  {seasonEpisode && (
                    <span className="text-white/50 font-sans text-xs sm:text-sm tracking-normal not-italic font-light">
                      {" • "} Season {seasonEpisode.seasonNum}, Episode {seasonEpisode.epNum}: &ldquo;{seasonEpisode.epTitle}&rdquo;
                    </span>
                  )}
                </h2>
              </div>
            </div>

            {/* Keyboard tips */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-black/80 border border-white/5 rounded-none text-white/30 font-mono text-[9px] tracking-wider uppercase">
              <HelpCircle className="w-3.5 h-3.5 text-white/20" />
              <span>Space: Play • Arrows: Seek • M: Mute</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UI Bottom Video Control Bar Panel */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-30 flex flex-col gap-4 pointer-events-auto"
          >
            {/* Timeline Scrubbing slider */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-white/40 w-12 text-right">
                {formatTime(currentTime)}
              </span>
              <input
                id="player-timeline-slider"
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleScrubChange}
                className="flex-grow h-1 bg-white/10 hover:h-1.5 rounded-none appearance-none cursor-pointer accent-amber-500 transition-all outline-none"
              />
              <span className="text-xs font-mono text-white/40 w-12 text-left">
                {formatTime(duration)}
              </span>
            </div>

            {/* Secondary Command Deck buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 sm:gap-6">
                {/* Play/Pause */}
                <button
                  id="player-play-toggle-btn"
                  onClick={togglePlay}
                  className="p-1 text-white hover:text-amber-500 hover:scale-105 transition cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-white hover:text-amber-500" />
                  ) : (
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-white hover:text-amber-500" />
                  )}
                </button>

                {/* Rewind 10s */}
                <button
                  id="player-rewind-btn"
                  onClick={seekBackward}
                  className="p-1 hover:text-amber-500 text-white/50 transition cursor-pointer"
                  title="Rewind 10s"
                >
                  <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Fast Forward 10s */}
                <button
                  id="player-ff-btn"
                  onClick={seekForward}
                  className="p-1 hover:text-amber-500 text-white/50 transition cursor-pointer"
                  title="Fast Forward 10s"
                >
                  <RotateCw className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Subtitles toggle */}
                <button
                  id="player-subtitles-toggle"
                  onClick={() => setShowSubtitles(!showSubtitles)}
                  className={`p-1 transition cursor-pointer ${
                    showSubtitles ? 'text-amber-500' : 'text-white/40 hover:text-white'
                  }`}
                  title="Toggle Subtitles"
                >
                  <Subtitles className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Volume bar with mute */}
                <div className="flex items-center gap-2 group">
                  <button
                    id="player-volume-toggle"
                    onClick={toggleMute}
                    className="p-1 hover:text-amber-500 text-white/50 transition cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
                    ) : (
                      <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                  </button>
                  <input
                    id="player-volume-slider"
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 sm:w-24 h-1 bg-white/10 rounded-none appearance-none cursor-pointer accent-amber-500 outline-none"
                  />
                </div>
              </div>

              {/* Action commands: speed menu + fullscreen */}
              <div className="flex items-center gap-4 relative">
                {/* Playback speed selector */}
                <button
                  id="player-speed-menu-btn"
                  onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                  className="px-3 py-1 text-[10px] font-mono font-bold rounded-none bg-black hover:bg-amber-500 hover:text-black text-white/80 transition border border-white/10 cursor-pointer tracking-wider"
                >
                  {playbackSpeed}x
                </button>

                {/* Speed dropdown floating config box */}
                <AnimatePresence>
                  {showSpeedMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-10 right-10 bg-black border border-white/15 p-1 rounded-none flex flex-col gap-1 z-40 min-w-[75px] shadow-2xl"
                    >
                      {[0.5, 1, 1.25, 1.5, 2].map((sp) => (
                        <button
                          key={sp}
                          id={`player-speed-opt-${sp}`}
                          onClick={() => changeSpeed(sp)}
                          className={`px-3 py-1.5 text-[10px] font-mono hover:bg-[#111] rounded-none text-left transition cursor-pointer ${
                            playbackSpeed === sp ? 'text-amber-500 font-bold bg-[#151515]' : 'text-white/60'
                          }`}
                        >
                          {sp}x
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Fullscreen */}
                <button
                  id="player-fullscreen-toggle"
                  onClick={toggleFullscreen}
                  className="p-1 hover:text-white text-white/50 transition hover:scale-105 cursor-pointer"
                  title="Toggle Fullscreen"
                >
                  <Maximize className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
