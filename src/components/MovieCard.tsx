import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Plus, Check, Star, Volume2, VolumeX } from 'lucide-react';
import { MediaItem } from '../types';

interface MovieCardProps {
  key?: string | number;
  item: MediaItem;
  onPlay: (item: MediaItem) => void;
  watchlist: string[];
  onToggleWatchlist: (id: string) => void;
  onOpenDetails: (item: MediaItem) => void;
}

export default function MovieCard({
  item,
  onPlay,
  watchlist,
  onToggleWatchlist,
  onOpenDetails,
}: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [shouldPlayVideo, setShouldPlayVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const inWatchlist = watchlist.includes(item.id);

  // Intentional delay before playing the video to prevent flickering during rapid mouse movements
  useEffect(() => {
    if (isHovered) {
      hoverTimerRef.current = setTimeout(() => {
        setShouldPlayVideo(true);
      }, 500);
    } else {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      setShouldPlayVideo(false);
    }

    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, [isHovered]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  return (
    <div
      id={`movie-card-container-${item.id}`}
      className="relative flex flex-col group rounded-none overflow-visible bg-[#111] border border-white/5 select-none pb-4 cursor-pointer hover:border-white/20 hover:bg-[#151515] transition duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpenDetails(item)}
    >
      {/* Media Box wrapper with standard aspect-ratio */}
      <div className="relative aspect-video w-full overflow-hidden rounded-none bg-[#050505] border-b border-white/5">
        <img
          src={item.backdropUrl}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-transform"
        />

        {/* Cinematic rating badge top-right */}
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-black/90 rounded-none flex items-center gap-1 border border-amber-500/20 text-[9px] font-mono font-bold text-amber-500 tracking-wider">
          <Star className="w-2.5 h-2.5 fill-current text-amber-500" />
          <span>{item.rating}</span>
        </div>

        {/* Type Badge bottom-left */}
        <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-black/85 border border-white/10 rounded-none text-[8px] font-bold tracking-widest font-mono uppercase text-white/80">
          {item.type}
        </div>

        {/* Hover Trailer looping clip */}
        <AnimatePresence>
          {shouldPlayVideo && item.videoUrl && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 w-full h-full bg-black z-10"
            >
              <video
                ref={videoRef}
                src={`${item.videoUrl}#t=1`}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover pointer-events-none"
              />
              {/* Individual mute controller on preview card */}
              <button
                onClick={toggleMute}
                className="absolute bottom-2 right-2 p-1.5 bg-black/80 hover:bg-black text-white rounded-none transition pointer-events-auto border border-white/10 z-20 cursor-pointer"
                title={isMuted ? 'Sound On' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3 h-3 text-amber-500" /> : <Volume2 className="w-3 h-3 text-amber-500" />}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Primary Context Section */}
      <div className="px-4.5 pt-3.5 flex flex-col justify-between flex-grow space-y-1">
        <div>
          <h3 className="font-serif italic text-md text-white group-hover:text-amber-500 transition duration-300 line-clamp-1 leading-tight">
            {item.title}
          </h3>
          <p className="text-[10px] font-mono text-white/40 tracking-wider">
            {item.releaseYear} • {item.duration}
          </p>
        </div>

        {/* Bottom tags & hover micro action deck */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5 mt-2">
          <div className="flex gap-1.5 flex-wrap max-w-2/3">
            {item.genres.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="text-[9px] uppercase tracking-widest bg-black/45 border border-white/5 px-2 py-0.5 rounded-none text-white/50 font-mono font-light scale-90 origin-left"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Quick Trigger Keys */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Quick Watchlist Add button */}
            <button
              id={`card-watchlist-btn-${item.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleWatchlist(item.id);
              }}
              className={`p-1.5 border transition duration-200 cursor-pointer rounded-none ${
                inWatchlist
                  ? 'border-amber-500 bg-amber-500/10 text-amber-500'
                  : 'border-white/10 bg-black/40 text-white/40 hover:text-white hover:border-white/35'
              }`}
              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {inWatchlist ? <Check className="w-3 h-3 text-amber-500" /> : <Plus className="w-3 h-3" />}
            </button>

            {/* Play trigger button */}
            <button
              id={`card-play-btn-${item.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onPlay(item);
              }}
              className="p-1.5 bg-white hover:bg-amber-500 hover:border-amber-500 text-black border border-white hover:border-[#101010] transition duration-200 rounded-none cursor-pointer"
              title="Quick Play"
            >
              <Play className="w-3 h-3 fill-current text-black" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
