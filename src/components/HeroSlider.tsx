import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Plus, Check, ChevronLeft, ChevronRight, Volume2, VolumeX, Info } from 'lucide-react';
import { MediaItem } from '../types';

interface HeroSliderProps {
  items: MediaItem[];
  onPlay: (item: MediaItem) => void;
  watchlist: string[];
  onToggleWatchlist: (id: string) => void;
  onOpenDetails: (item: MediaItem) => void;
}

export default function HeroSlider({
  items,
  onPlay,
  watchlist,
  onToggleWatchlist,
  onOpenDetails,
}: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeItem = items[currentIndex];

  useEffect(() => {
    // Automatically roll to next item after 12 seconds if not interacting intensely
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
      setIsPlayingVideo(true); // Restart trailer auto-play for next item
    }, 12000);
    return () => clearInterval(timer);
  }, [items.length, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
    setIsPlayingVideo(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    setIsPlayingVideo(true);
  };

  const inWatchlist = watchlist.includes(activeItem?.id || '');

  return (
    <div className="relative w-full h-[85vh] sm:h-[90vh] overflow-hidden bg-black flex items-center justify-center select-none" id="hero-slider">
      {/* Background Media Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full"
        >
          {isPlayingVideo && activeItem.videoUrl ? (
            <div className="absolute inset-0 w-full h-full">
              <video
                ref={videoRef}
                src={`${activeItem.videoUrl}#t=1`}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover object-center scaling-video scale-[1.05]"
                onPlay={() => setIsPlayingVideo(true)}
              />
            </div>
          ) : (
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat scale-[1.02]"
              style={{ backgroundImage: `url(${activeItem.backdropUrl})` }}
            />
          )}

          {/* Epic Ambient Edge Overlays & Theater Dark Masks */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black/90 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-zinc-950/30 pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content Overlay */}
      <div className="absolute left-0 right-0 bottom-0 top-0 flex flex-col justify-end px-4 sm:px-8 md:px-16 pb-16 z-10 max-w-7xl mx-auto pointer-events-none">
        <div className="max-w-2xl text-left space-y-5 pointer-events-auto">
          {/* Genre chips & Badge metadata */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2.5 items-center text-xs text-white/50 font-mono tracking-widest uppercase mb-1"
          >
            <span className="px-2.5 py-0.5 bg-amber-500 text-black font-extrabold text-[9px] tracking-[0.2em] uppercase font-mono">
              Exclusive Premiere
            </span>
            <span className="px-2 py-0.5 border border-white/20 bg-black/50 text-[9px] tracking-wider text-white">
              {activeItem.maturityRating}
            </span>
            <span className="px-2 py-0.5 border border-white/20 bg-black/50 text-[9px] tracking-wider text-amber-500 font-bold">
              ★ {activeItem.rating}
            </span>
            <div className="flex gap-2 text-white/60 ml-1 text-[11px] tracking-wider">
              {activeItem.genres.map((g) => (
                <span key={g} className="after:content-['•'] after:ml-2 last:after:content-[''] font-sans">
                  {g}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Master title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
            className="text-5xl sm:text-7xl md:text-8xl font-serif italic font-normal leading-[0.85] tracking-tight text-[#F5F5F5] drop-shadow-md select-text"
          >
            {activeItem.title}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xs sm:text-xs font-semibold font-mono text-amber-500 tracking-[0.3em] uppercase"
          >
            {activeItem.tagline}
          </motion.p>

          {/* Overview summary */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-sm sm:text-base text-white/80 font-serif italic font-light leading-relaxed max-w-xl drop-shadow line-clamp-3"
          >
            {activeItem.overview}
          </motion.p>

          {/* Active play widgets / Interactive triggers */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4 items-center"
          >
            {/* Play Button */}
            <button
              id={`hero-play-btn-${activeItem.id}`}
              onClick={() => onPlay(activeItem)}
              className="px-10 py-4 bg-white hover:bg-amber-500 text-black text-xs uppercase tracking-[0.2em] font-bold flex items-center gap-2 cursor-pointer transition-colors duration-300 rounded-none shadow-2xl"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Now</span>
            </button>

            {/* Watchlist Toggle */}
            <button
              id={`hero-watchlist-btn-${activeItem.id}`}
              onClick={() => onToggleWatchlist(activeItem.id)}
              className={`px-10 py-4 border text-xs uppercase tracking-[0.2em] font-bold flex items-center gap-2 cursor-pointer transition-colors duration-300 rounded-none backdrop-blur-sm ${
                inWatchlist
                  ? 'border-amber-500/50 text-amber-500 bg-amber-950/10'
                  : 'border-white/20 text-white hover:border-white hover:bg-white/5'
              }`}
            >
              {inWatchlist ? (
                <>
                  <Check className="w-4 h-4 text-amber-500" />
                  <span>On List</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>+ My List</span>
                </>
              )}
            </button>

            {/* Quick Info & Details */}
            <button
              id={`hero-info-btn-${activeItem.id}`}
              onClick={() => onOpenDetails(activeItem)}
              className="p-4 border border-white/20 hover:border-white text-white/80 hover:text-white rounded-none cursor-pointer transition duration-200 backdrop-blur-sm bg-black/20"
              title="Show Details"
            >
              <Info className="w-4 h-4" />
            </button>

            {/* Mute toggle */}
            <button
              id={`hero-mute-btn-${activeItem.id}`}
              onClick={() => setIsMuted(!isMuted)}
              className="p-4 border border-white/20 hover:border-white text-white/80 hover:text-white rounded-none ml-1 cursor-pointer transition duration-200 backdrop-blur-sm bg-black/20"
              title={isMuted ? 'Unmute trailer' : 'Mute trailer'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-amber-500" /> : <Volume2 className="w-4 h-4 text-white" />}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Chevron Sliders navigation markers */}
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 z-20 pointer-events-none">
        <button
          id="hero-left-arrow"
          onClick={handlePrev}
          className="p-4 rounded-none bg-black/60 border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition duration-200 cursor-pointer pointer-events-auto shadow-md"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-0 flex items-center pr-4 z-20 pointer-events-none">
        <button
          id="hero-right-arrow"
          onClick={handleNext}
          className="p-4 rounded-none bg-black/60 border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition duration-200 cursor-pointer pointer-events-auto shadow-md"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Progress Dots bottom tracker */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20 bg-black/80 px-4 py-2.5 rounded-none border border-white/10">
        {items.map((item, idx) => (
          <button
            key={item.id}
            id={`hero-dot-${item.id}`}
            onClick={() => {
              setCurrentIndex(idx);
              setIsPlayingVideo(true);
            }}
            className={`h-0.5 transition-all duration-300 cursor-pointer ${
              idx === currentIndex ? 'w-8 bg-amber-500' : 'w-4 bg-white/20 hover:bg-white/50'
            }`}
            title={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
