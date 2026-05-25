import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Play, Plus, Check, Star, Film, Award } from 'lucide-react';
import { MediaItem } from '../types';

interface MediaDetailSheetProps {
  item: MediaItem;
  watchlist: string[];
  onToggleWatchlist: (id: string) => void;
  onPlay: (item: MediaItem, episode?: { seasonNum: number; epNum: number; epTitle: string } | null) => void;
  onClose: () => void;
}

export default function MediaDetailSheet({
  item,
  watchlist,
  onToggleWatchlist,
  onPlay,
  onClose,
}: MediaDetailSheetProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'episodes' | 'details'>('overview');
  const [selectedSeason, setSelectedSeason] = useState(1);

  const inWatchlist = watchlist.includes(item.id);

  const hasEpisodes = item.type === 'series' && item.seasons && item.seasons.length > 0;
  const currentSeason = item.seasons?.find((s) => s.seasonNumber === selectedSeason);

  return (
    <div
      id="media-detail-sheet-backdrop"
      className="fixed inset-0 z-40 bg-black/90 backdrop-blur-sm overflow-y-auto flex justify-center items-start pt-[5vh] pb-[5vh] px-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        className="w-full max-w-4xl bg-[#111] rounded-none border border-white/10 overflow-hidden shadow-2xl relative z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating close trigger */}
        <button
          id="detail-sheet-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black hover:bg-[#fff] hover:text-black border border-white/10 rounded-none text-white/70 transition z-20 cursor-pointer text-xs"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero Banner header */}
        <div className="relative w-full h-[30vh] sm:h-[40vh] bg-black overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${item.backdropUrl})` }}
          />

          {/* Overlay shades */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#111] via-[#111]/70 to-transparent" />
          <div className="absolute inset-0 bg-black/35" />

          {/* Banner core info overlay */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end space-y-2.5">
            <div className="flex flex-wrap gap-2 items-center text-[10px] font-mono tracking-widest">
              <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 font-bold text-amber-500 rounded-none uppercase text-[8px]">
                {item.type}
              </span>
              <span className="px-2 py-0.5 bg-black/50 text-white/70 rounded-none border border-white/10 uppercase text-[8px]">
                {item.maturityRating}
              </span>
              <span className="text-white/60 tracking-wider">{item.releaseYear}</span>
              <span className="text-white/30 font-sans">•</span>
              <span className="text-white/60 tracking-wider">{item.duration}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif text-white font-light tracking-tight italic">
              {item.title}
            </h1>

            {item.tagline && (
              <p className="text-xs font-semibold text-amber-500 font-mono tracking-widest italic uppercase">
                &ldquo;{item.tagline}&rdquo;
              </p>
            )}
          </div>
        </div>

        {/* Actions bar and Main navigation list */}
        <div className="px-6 py-4 bg-black border-y border-white/5 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex gap-2">
            {/* Play Button */}
            <button
              id="detail-play-btn"
              onClick={() => onPlay(item)}
              className="px-6 py-2 bg-white hover:bg-amber-500 text-black rounded-none font-mono font-bold tracking-widest text-[10px] uppercase flex items-center gap-2 cursor-pointer transition duration-300"
            >
              <Play className="w-3.5 h-3.5 fill-current text-black" />
              <span>Stream {item.type === 'movie' ? 'Movie' : 'Teaser'}</span>
            </button>

            {/* Watchlist toggle button */}
            <button
              id="detail-watchlist-btn"
              onClick={() => onToggleWatchlist(item.id)}
              className={`px-5 py-2 border rounded-none text-[10px] font-mono font-bold tracking-widest uppercase flex items-center gap-2 cursor-pointer transition duration-300 ${
                inWatchlist
                  ? 'border-amber-500 text-amber-500 bg-amber-500/5'
                  : 'border-white/15 text-white/60 hover:text-white hover:border-white/50 bg-[#151515]'
              }`}
            >
              {inWatchlist ? (
                <>
                  <Check className="w-3.5 h-3.5 text-amber-500" />
                  <span>On Deck</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Save Deck</span>
                </>
              )}
            </button>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 bg-black/60 px-3 py-1.5 rounded-none border border-white/5 text-xs font-mono text-white/70">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
            <span className="text-amber-500 font-extrabold">{item.rating}</span>
            <span className="text-white/30">/ 10</span>
          </div>
        </div>

        {/* Page Inner layout Tabs control */}
        <div className="flex border-b border-white/10 bg-black px-6">
          <button
            id="tab-overview-btn"
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-[10px] font-mono font-bold border-b-2 tracking-widest transition uppercase cursor-pointer ${
              activeTab === 'overview'
                ? 'border-amber-500 text-white font-extrabold'
                : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            Overview
          </button>

          {hasEpisodes && (
            <button
              id="tab-episodes-btn"
              onClick={() => setActiveTab('episodes')}
              className={`py-3 px-4 text-[10px] font-mono font-bold border-b-2 tracking-widest transition uppercase cursor-pointer ${
                activeTab === 'episodes'
                  ? 'border-amber-500 text-white font-extrabold'
                  : 'border-transparent text-white/40 hover:text-white'
              }`}
            >
              Episodes
            </button>
          )}

          <button
            id="tab-details-btn"
            onClick={() => setActiveTab('details')}
            className={`py-3 px-4 text-[10px] font-mono font-bold border-b-2 tracking-widest transition uppercase cursor-pointer ${
              activeTab === 'details'
                ? 'border-amber-500 text-white font-extrabold'
                : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            Details
          </button>
        </div>

        {/* Tab content panel */}
        <div className="p-6 sm:p-8 text-left bg-[#111] min-h-[25vh]">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Side poster */}
                <div className="w-32 sm:w-44 shrink-0 aspect-[2/3] rounded-none overflow-hidden border border-white/10 shadow-xl hidden sm:block">
                  <img src={item.posterUrl} alt={item.title} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-4">
                  <p className="text-white/80 text-sm leading-relaxed tracking-wide font-sans font-light">
                    {item.overview}
                  </p>

                  <div className="space-y-2 text-xs text-white/50 font-sans pt-4 border-t border-white/5">
                    {item.director && (
                      <p>
                        <strong className="text-white font-mono tracking-wider uppercase text-[9px] mr-1">Director:</strong> {item.director}
                      </p>
                    )}
                    {item.creator && (
                      <p>
                        <strong className="text-white font-mono tracking-wider uppercase text-[9px] mr-1">Creator:</strong> {item.creator}
                      </p>
                    )}
                    <p>
                      <strong className="text-white font-mono tracking-wider uppercase text-[9px] mr-1">Cast:</strong> {item.cast.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'episodes' && hasEpisodes && (
            <div className="space-y-6">
              {/* Season dropdown selection buttons */}
              <div className="flex gap-2">
                {item.seasons?.map((s) => (
                  <button
                    key={s.seasonNumber}
                    id={`season-opt-btn-${s.seasonNumber}`}
                    onClick={() => setSelectedSeason(s.seasonNumber)}
                    className={`px-4 py-1.5 rounded-none text-[9px] font-mono border transition cursor-pointer uppercase tracking-wider ${
                      selectedSeason === s.seasonNumber
                        ? 'bg-amber-500/10 text-amber-500 border-amber-500 font-bold'
                        : 'border-white/10 bg-black/45 text-white/50 hover:text-white hover:border-white/20'
                    }`}
                  >
                    Season {s.seasonNumber}
                  </button>
                ))}
              </div>

              {/* Episodes cards stack list */}
              <div className="grid grid-cols-1 gap-4">
                {currentSeason?.episodes.map((ep) => (
                  <div
                    key={ep.id}
                    id={`episode-card-${ep.id}`}
                    onClick={() =>
                      onPlay(item, {
                        seasonNum: selectedSeason,
                        epNum: ep.episodeNumber,
                        epTitle: ep.title,
                      })
                    }
                    className="p-3 bg-black/40 border border-white/5 hover:border-white/15 transition duration-300 flex flex-col sm:flex-row gap-4 items-start sm:items-center cursor-pointer group rounded-none"
                  >
                    {/* Tiny responsive thumbnail overlay */}
                    <div className="w-full sm:w-40 shrink-0 aspect-video rounded-none overflow-hidden relative bg-black border border-white/5">
                      <img
                        src={ep.thumbnailUrl}
                        alt={ep.title}
                        className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition duration-200 flex items-center justify-center">
                        <div className="p-2 bg-white text-black border border-white scale-0 group-hover:scale-100 transition duration-300 rounded-none">
                          <Play className="w-3.5 h-3.5 fill-current text-black" />
                        </div>
                      </div>
                    </div>

                    {/* Meta stack */}
                    <div className="flex-grow space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif italic text-sm text-white group-hover:text-amber-500 transition duration-300 leading-tight">
                          {ep.episodeNumber}. {ep.title}
                        </h4>
                        <span className="text-[10px] font-mono text-white/40 tracking-wider whitespace-nowrap">{ep.duration}</span>
                      </div>
                      <p className="text-xs text-white/50 leading-relaxed font-light line-clamp-2">
                        {ep.overview}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-light tracking-wide leading-relaxed">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-white font-serif italic text-md border-b border-white/10 pb-1.5 font-normal">
                  <Film className="w-4 h-4 text-amber-500" />
                  <span>Production Info</span>
                </div>
                <div className="space-y-2.5 text-white/60">
                  <p>
                    <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Maturity:</strong>{' '}
                    {item.maturityRating} - Suitable for target audience
                  </p>
                  <p>
                    <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Runtime:</strong>{' '}
                    {item.duration}
                  </p>
                  <p>
                    <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Released:</strong>{' '}
                    {item.releaseYear}
                  </p>
                  {item.viewsCount && (
                    <p>
                      <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Global Views:</strong>{' '}
                      {item.viewsCount}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-white font-serif italic text-md border-b border-white/10 pb-1.5 font-normal">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Creative Team</span>
                </div>
                <div className="space-y-2.5 text-white/60">
                  {item.director && (
                    <p>
                      <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Director:</strong>{' '}
                      {item.director}
                    </p>
                  )}
                  {item.creator && (
                    <p>
                      <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Creator:</strong>{' '}
                      {item.creator}
                    </p>
                  )}
                  <p>
                    <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Main Cast:</strong>{' '}
                    {item.cast.join(', ')}
                  </p>
                  <p>
                    <strong className="text-white font-mono uppercase tracking-widest text-[9px] mr-1.5 font-bold">Genres:</strong>{' '}
                    {item.genres.join(' / ')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
