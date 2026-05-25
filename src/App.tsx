import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Film,
  TrendingUp,
  Tv,
  User,
  Search,
  Bell,
  SlidersHorizontal,
  Bookmark,
  Play,
  Share2,
  Trash2,
  Sparkles,
  Zap,
  Clock,
  Heart,
  ChevronRight,
  MonitorPlay,
  RotateCcw,
  Check,
  Plus
} from 'lucide-react';

import { MediaItem, UserProfile } from './types';
import { MEDIA_DATA, GENRES_LIST } from './data/movies';

import HeroSlider from './components/HeroSlider';
import MovieCard from './components/MovieCard';
import TheaterPlayer from './components/TheaterPlayer';
import MediaDetailSheet from './components/MediaDetailSheet';
import SkeletonGrid from './components/SkeletonGrid';

export default function App() {
  // Navigation pages tracking
  const [activePage, setActivePage] = useState<'home' | 'trending' | 'movies' | 'series' | 'profile'>('home');

  // Search and global filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState<'rating' | 'release' | 'popularity'>('rating');

  // Active cinematic playback states
  const [activePlayingItem, setActivePlayingItem] = useState<MediaItem | null>(null);
  const [activePlayingEpisode, setActivePlayingEpisode] = useState<{ seasonNum: number; epNum: number; epTitle: string } | null>(null);

  // Focus detail overlays
  const [selectedItemForDetails, setSelectedItemForDetails] = useState<MediaItem | null>(null);

  // Global loading simulator
  const [isLoading, setIsLoading] = useState(false);

  // Watchlist & Profile storage
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Cinophile Viewer',
    email: 'viewer@cinematique.app',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    subscriptionTier: 'Gold Omnipresent',
    membershipSince: 'May 2026',
    favoriteGenres: ['Sci-Fi', 'Action', 'Thriller'],
    watchHistory: ['cyberpunk-2099', 'sabre-shield'],
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedName, setEditedName] = useState(userProfile.name);
  const [editedAvatar, setEditedAvatar] = useState(userProfile.avatarUrl);

  const [notifications, setNotifications] = useState([
    { id: '1', text: 'New Episode of ECHOES OF THE GRID is now streaming!', read: false },
    { id: '2', text: 'CHRONO_POINT: 2099 is trending #1 in your area.', read: false },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Simulated static stats
  const simulatedMinutesStreamed = 23740; // 395 hours

  // Pre-populate watchlist & profile from LocalStorage on mount
  useEffect(() => {
    const savedWatchlist = localStorage.getItem('cinematique_watchlist');
    if (savedWatchlist) {
      try {
        setWatchlist(JSON.parse(savedWatchlist));
      } catch (e) {
        setWatchlist([]);
      }
    } else {
      // Default initial watchlist items
      const initial = ['cyberpunk-2099', 'dustlands'];
      setWatchlist(initial);
      localStorage.setItem('cinematique_watchlist', JSON.stringify(initial));
    }

    const savedProfile = localStorage.getItem('cinematique_profile');
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile));
        const parsed = JSON.parse(savedProfile);
        setEditedName(parsed.name);
        setEditedAvatar(parsed.avatarUrl);
      } catch (e) {}
    }
  }, []);

  // Sync watchlist adjustments
  const toggleWatchlist = (id: string) => {
    let next: string[] = [];
    if (watchlist.includes(id)) {
      next = watchlist.filter((item) => item !== id);
    } else {
      next = [...watchlist, id];
    }
    setWatchlist(next);
    localStorage.setItem('cinematique_watchlist', JSON.stringify(next));
  };

  // Profile save sync
  const handleSaveProfile = () => {
    const updated: UserProfile = {
      ...userProfile,
      name: editedName,
      avatarUrl: editedAvatar,
    };
    setUserProfile(updated);
    localStorage.setItem('cinematique_profile', JSON.stringify(updated));
    setIsEditingProfile(false);
  };

  // Loader simulation helper for smooth visual feedback
  const triggerPageWithLoader = (page: 'home' | 'trending' | 'movies' | 'series' | 'profile') => {
    setIsLoading(true);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsLoading(false);
    }, 450);
  };

  // Movie search query matches
  const filteredMedia = MEDIA_DATA.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.genres.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.director && item.director.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGenre = selectedGenre === 'All' || item.genres.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });

  // Sort calculations
  const sortedAndFilteredMedia = [...filteredMedia].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'release') return b.releaseYear - a.releaseYear;
    // popularity: sort by simulated rank or view estimates
    const aViews = parseFloat(a.viewsCount || '0');
    const bViews = parseFloat(b.viewsCount || '0');
    return bViews - aViews;
  });

  const trendingItems = MEDIA_DATA.filter((item) => item.trendingRank !== undefined).sort(
    (a, b) => (a.trendingRank || 0) - (b.trendingRank || 0)
  );

  const moviesOnly = sortedAndFilteredMedia.filter((item) => item.type === 'movie');
  const seriesOnly = sortedAndFilteredMedia.filter((item) => item.type === 'series');

  // Launch global cinematic multimedia player
  const startPlayback = (
    item: MediaItem,
    episode: { seasonNum: number; epNum: number; epTitle: string } | null = null
  ) => {
    setActivePlayingItem(item);
    setActivePlayingEpisode(episode);

    // Save to simulate viewing history
    if (!userProfile.watchHistory.includes(item.id)) {
      const nextHistory = [item.id, ...userProfile.watchHistory.slice(0, 7)];
      const updated = { ...userProfile, watchHistory: nextHistory };
      setUserProfile(updated);
      localStorage.setItem('cinematique_profile', JSON.stringify(updated));
    }
  };

  // Available custom premium avatars
  const AVATAR_OPTIONS = [
    { name: 'Red Hood Recipient', url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' },
    { name: 'Cyberpunk Sentinel', url: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=150&q=80' },
    { name: 'Stellar explorer', url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80' },
    { name: 'Chrono Operator', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  ];

  return (
    <div className="bg-[#050505] text-[#F5F5F5] min-h-screen font-sans block relative selection:bg-amber-500 selection:text-black" id="main-app">
      
      {/* Top Header Glassmorphic Bar */}
      <header className="sticky top-0 z-30 bg-[#050505]/95 backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
          
          {/* Logo brand */}
          <div
            id="brand-logo"
            onClick={() => triggerPageWithLoader('home')}
            className="flex items-center gap-2 cursor-pointer group text-[#F5F5F5] hover:text-amber-500 transition-colors"
          >
            <span className="text-2xl font-bold tracking-tighter italic font-serif">CINÉ</span>
          </div>

          {/* Navigation links stack desktop */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium text-white/60">
            {[
              { id: 'home', label: 'Home' },
              { id: 'trending', label: 'Trending', icon: <TrendingUp className="w-3.5 h-3.5 inline mr-1 text-amber-500" /> },
              { id: 'movies', label: 'Movies' },
              { id: 'series', label: 'Series' },
              { id: 'profile', label: 'Profile', icon: <User className="w-3.5 h-3.5 inline mr-1 text-amber-500" /> },
            ].map((p) => (
              <button
                key={p.id}
                id={`nav-link-${p.id}`}
                onClick={() => triggerPageWithLoader(p.id as any)}
                className={`transition duration-300 cursor-pointer flex items-center hover:text-white relative py-1 ${
                  activePage === p.id ? 'text-white border-b border-white pb-1' : 'text-white/60'
                }`}
              >
                {p.icon && p.icon}
                <span>{p.label}</span>
              </button>
            ))}
          </nav>

          {/* Search bar & profile control block */}
          <div className="flex items-center gap-4 flex-grow max-w-xs md:max-w-none md:flex-grow-0 justify-end">
            
            {/* Quick search input widget */}
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-white/30 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="header-search-bar"
                type="text"
                placeholder="Search movies, genres, catalog..."
                value={searchQuery}
                aria-label="Search field"
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activePage !== 'movies' && activePage !== 'series') {
                    setActivePage('movies'); // Route to search results automatically
                  }
                }}
                className="pl-9 pr-4 py-1.5 w-44 md:w-60 bg-[#111] border border-white/10 text-xs text-white rounded-none focus:w-64 focus:outline-none focus:border-white transition-all font-sans leading-none placeholder-white/40"
              />
            </div>

            {/* Simulated Notifications Button */}
            <div className="relative">
              <button
                id="notifications-bell-btn"
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2.5 bg-[#111] hover:bg-[#1a1a1a] text-white/50 hover:text-white rounded-none border border-white/10 relative cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              </button>

              {/* Float popover of notices */}
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute right-0 mt-3 w-72 bg-[#111] border border-white/10 rounded-none p-4 text-left space-y-3 z-40 shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <span className="text-[10px] font-mono tracking-widest font-bold text-white/50">NEWS / BULLETINS</span>
                    </div>
                    <div className="space-y-2.5">
                      {notifications.map((n) => (
                        <div key={n.id} className="text-xs text-white/80 font-sans border-b border-white/5 pb-2.5 last:border-none last:pb-0">
                          <p className="leading-relaxed font-light italic">{n.text}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile circular avatar linking trigger */}
            <button
              id="header-profile-link"
              onClick={() => triggerPageWithLoader('profile')}
              className="w-8 h-8 rounded-full overflow-hidden border border-white/10 hover:border-amber-500 transition cursor-pointer md:block hidden scale-[1.05]"
              title="My Profile"
            >
              <img src={userProfile.avatarUrl} alt="User Avatar" className="w-full h-full object-cover" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container contents */}
      <main className="w-full relative min-h-[80vh] bg-[#050505] pb-20">
        
        {/* Loader backdrop screen overlay */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-x-0 top-0 h-96 flex flex-col justify-center items-center z-20 bg-[#050505] space-y-4"
            >
              <div className="w-12 h-12 rounded-none border-t border-r border-amber-500 animate-spin" />
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.3em]">Curation in progress...</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Home Cinema Page */}
        {activePage === 'home' && !isLoading && (
          <div className="space-y-12 animate-fade-in" id="home-view">
            {/* Immersive cinematic hero gallery slider */}
            <HeroSlider
              items={MEDIA_DATA.slice(0, 3)}
              onPlay={(item) => startPlayback(item)}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
              onOpenDetails={(item) => setSelectedItemForDetails(item)}
            />

            {/* Block sections list wrapper */}
            <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16 relative -mt-16 sm:-mt-24 z-20">
              
              {/* Category selector slider list */}
              <div className="flex gap-4 overflow-x-auto py-2.5 whitespace-nowrap scrollbar-hide shrink-0 pb-3 border-b border-white/10 bg-black/60 backdrop-blur-md p-3">
                {GENRES_LIST.map((genre) => (
                  <button
                    key={genre}
                    id={`genre-btn-${genre}`}
                    onClick={() => {
                      setSelectedGenre(genre);
                      triggerPageWithLoader('movies');
                    }}
                    className={`px-4.5 py-1.5 text-xs text-[10px] uppercase tracking-[0.25em] font-bold transition duration-300 cursor-pointer ${
                      selectedGenre === genre
                        ? 'text-amber-500 border-b border-amber-500 pb-1 rounded-none'
                        : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {genre === 'All' ? 'ALL ARCHIVES' : genre.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Trending Ribbon Section */}
              <div className="space-y-6">
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-[11px] uppercase tracking-[0.4em] font-semibold text-white/40 flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                    <span>Trending This Week</span>
                  </h2>
                  <div className="h-[1px] flex-1 bg-white/10 mx-6 mb-1.5 hidden sm:block"></div>
                  <button
                    id="view-all-trending"
                    onClick={() => triggerPageWithLoader('trending')}
                    className="text-[10px] uppercase tracking-widest text-[#F5F5F5] hover:text-amber-500 cursor-pointer flex items-center gap-1 transition duration-300"
                  >
                    <span>View All</span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {trendingItems.slice(0, 4).map((item) => (
                    <MovieCard
                      key={item.id}
                      item={item}
                      onPlay={(item) => startPlayback(item)}
                      watchlist={watchlist}
                      onToggleWatchlist={toggleWatchlist}
                      onOpenDetails={(item) => setSelectedItemForDetails(item)}
                    />
                  ))}
                </div>
              </div>

              {/* Simulated Watchlist / Saved for Later Continue Streaming */}
              {watchlist.length > 0 && (
                <div className="space-y-6 bg-[#111]/40 border border-white/5 p-6 sm:p-8 rounded-none">
                  <div className="flex justify-between items-end mb-6">
                    <h2 className="text-[11px] uppercase tracking-[0.4em] font-semibold text-white/40 flex items-center gap-2">
                      <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-current" />
                      <span>My Curated Watchlist</span>
                    </h2>
                    <div className="h-[1px] flex-1 bg-white/10 mx-6 mb-1.5 hidden sm:block"></div>
                    <span className="text-[10px] font-mono text-white/40">{watchlist.length} Features Saved</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {MEDIA_DATA.filter((m) => watchlist.includes(m.id))
                      .slice(0, 4)
                      .map((item) => (
                        <MovieCard
                          key={item.id}
                          item={item}
                          onPlay={(item) => startPlayback(item)}
                          watchlist={watchlist}
                          onToggleWatchlist={toggleWatchlist}
                          onOpenDetails={(item) => setSelectedItemForDetails(item)}
                        />
                      ))}
                  </div>
                </div>
              )}

              {/* Science Fiction & Speculative Section */}
              <div className="space-y-6">
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-[11px] uppercase tracking-[0.4em] font-semibold text-white/40">
                    Science Fiction Odyssey
                  </h2>
                  <div className="h-[1px] flex-1 bg-white/10 mx-6 mb-1.5 hidden sm:block"></div>
                  <span className="text-[10px] uppercase tracking-widest text-white/50 italic font-serif">Speculative Cinema</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {MEDIA_DATA.filter((m) => m.genres.includes('Sci-Fi'))
                    .slice(0, 4)
                    .map((item) => (
                      <MovieCard
                        key={item.id}
                        item={item}
                        onPlay={(item) => startPlayback(item)}
                        watchlist={watchlist}
                        onToggleWatchlist={toggleWatchlist}
                        onOpenDetails={(item) => setSelectedItemForDetails(item)}
                      />
                    ))}
                </div>
              </div>

              {/* Action & Adventure adrenaline surge */}
              <div className="space-y-6">
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-[11px] uppercase tracking-[0.4em] font-semibold text-white/40">
                    Adrenaline Rush
                  </h2>
                  <div className="h-[1px] flex-1 bg-white/10 mx-6 mb-1.5 hidden sm:block"></div>
                  <span className="text-[10px] uppercase tracking-widest text-white/50 italic font-serif">Visceral Motion</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {MEDIA_DATA.filter((m) => m.genres.includes('Action'))
                    .slice(0, 4)
                    .map((item) => (
                      <MovieCard
                        key={item.id}
                        item={item}
                        onPlay={(item) => startPlayback(item)}
                        watchlist={watchlist}
                        onToggleWatchlist={toggleWatchlist}
                        onOpenDetails={(item) => setSelectedItemForDetails(item)}
                      />
                    ))}
                </div>
              </div>

            </section>
          </div>
        )}

        {/* Trending Page */}
        {activePage === 'trending' && !isLoading && (
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 sm:py-12 space-y-10 animate-fade-in" id="trending-view">
            {/* Header cover banner */}
            <div className="p-8 sm:p-12 rounded-none bg-[#111] border border-white/5 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 rounded-none text-amber-500 font-mono text-[9px] uppercase font-bold w-fit tracking-widest">
                  <TrendingUp className="w-3 h-3" />
                  <span>CURATOR INDEX DECK</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-serif italic text-white font-light tracking-tight leading-none">
                  Hot Charts Today
                </h1>
                <p className="text-xs sm:text-sm text-white/60 font-serif italic max-w-xl">
                  Global spectator metrics and screen duration tallies representing the most acclaimed features of the current cycle.
                </p>
              </div>

              {/* Mini statistic card of total viewer metrics */}
              <div className="px-6 py-4 bg-black/60 border border-white/10 rounded-none leading-none flex items-center gap-4">
                <Sparkles className="w-8 h-8 text-amber-500 fill-current" />
                <div>
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">ENGAGEMENT INDEX</p>
                  <p className="text-2xl font-serif italic font-bold mt-1 text-white">99.8M <span className="text-xs font-mono font-normal text-amber-500">+12.4%</span></p>
                </div>
              </div>
            </div>

            {/* Trending Ranked Grid Block */}
            <div className="grid grid-cols-1 gap-6">
              {trendingItems.map((item, idx) => {
                const isWatchlisted = watchlist.includes(item.id);
                return (
                  <div
                    key={item.id}
                    id={`trending-row-${item.id}`}
                    onClick={() => setSelectedItemForDetails(item)}
                    className="p-5 rounded-none bg-[#111] border border-white/5 hover:border-white/10 transition duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center relative overflow-hidden group cursor-pointer"
                  >
                    {/* Glowing side accent */}
                    <div className="absolute left-0 inset-y-0 w-1 bg-amber-500 opacity-0 group-hover:opacity-100 transition duration-300" />

                    {/* Left Rank big serial plate */}
                    <div className="flex items-center md:justify-center font-serif italic text-5xl sm:text-7xl text-white/10 group-hover:text-amber-500 transition duration-300 shrink-0 select-none md:w-20 pl-2">
                      #{idx + 1}
                    </div>

                    {/* Movie Cover/Thumbnail scaled */}
                    <div className="aspect-video w-full md:w-56 shrink-0 rounded-none overflow-hidden relative bg-[#050505] border border-white/5">
                      <img src={item.backdropUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                        <div className="p-3 rounded-none bg-white text-black transform scale-90 group-hover:scale-100 transition duration-300 shadow-2xl">
                          <Play className="w-4 h-4 fill-current" />
                        </div>
                      </div>
                    </div>

                    {/* Meta and Synopsis */}
                    <div className="flex-grow space-y-2.5 text-left">
                      <div className="flex flex-wrap gap-2.5 items-center">
                        <h3 className="font-serif italic text-xl sm:text-2xl text-white group-hover:text-amber-500 transition line-clamp-1 leading-none">
                          {item.title}
                        </h3>
                        <span className="px-2 py-0.5 border border-white/10 rounded-none bg-black/45 font-mono text-[9px] text-[#F5F5F5]">
                          {item.releaseYear}
                        </span>
                        <span className="px-2 py-0.5 border border-amber-500/20 rounded-none font-bold font-mono text-[9px] text-amber-500 bg-amber-500/5">
                          ★ {item.rating}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light italic line-clamp-2 max-w-3xl">
                        {item.overview}
                      </p>

                      <div className="flex gap-2 flex-wrap text-white/50 text-[10px] tracking-wider uppercase font-mono">
                        {item.genres.map((g) => (
                          <span key={g} className="px-2 py-0.5 border border-white/5 bg-black/20">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right side stat actions */}
                    <div className="flex flex-row md:flex-col items-center gap-4 shrink-0 w-full md:w-auto border-t md:border-t-0 border-white/10 pt-4 md:pt-0 justify-between md:justify-center">
                      <div className="leading-none text-left md:text-right font-mono">
                        <p className="text-[9px] text-white/30 uppercase tracking-widest">TRAFFIC INDEX</p>
                        <p className="text-md font-bold mt-1 text-white">{item.viewsCount} Streams</p>
                      </div>

                      <div className="flex gap-2">
                        {/* Watchlist */}
                        <button
                          id={`trending-watchlist-${item.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWatchlist(item.id);
                          }}
                          className={`p-3 border rounded-none transition duration-200 cursor-pointer ${
                            isWatchlisted
                              ? 'border-amber-500/50 bg-amber-550/5 text-amber-500'
                              : 'border-white/10 hover:border-white text-white/60 hover:text-white'
                          }`}
                          title="Bookmark"
                        >
                          {isWatchlisted ? <Check className="w-4 h-4 text-amber-500" /> : <Plus className="w-4 h-4" />}
                        </button>

                        {/* Interactive Play */}
                        <button
                          id={`trending-play-${item.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            startPlayback(item);
                          }}
                          className="px-6 py-3 bg-white hover:bg-amber-500 text-black rounded-none font-bold text-xs uppercase tracking-[0.2em] flex items-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Stream</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Movies Library Catalog Page */}
        {activePage === 'movies' && !isLoading && (
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 sm:py-12 space-y-10 animate-fade-in" id="movies-view">
            
            {/* Catalog Controller panel */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-8">
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl font-serif italic text-white font-light tracking-tight leading-none">
                  Cinematic Feature Films
                </h1>
                <p className="text-xs sm:text-sm text-white/50 font-serif italic">
                  Full length masterworks selected for evocative screenplay, breathtaking lighting, and soundscape architecture.
                </p>
              </div>

              {/* Filter controls deck */}
              <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
                <SlidersHorizontal className="w-3.5 h-3.5 text-white/45 mr-1 hidden sm:block" />
                
                {/* Genre Selector dropdown */}
                <select
                  id="movies-genre-dropdown"
                  value={selectedGenre}
                  aria-label="Genre Selection"
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="px-3 py-1.5 bg-[#111] border border-white/10 rounded-none text-xs font-mono text-white outline-none focus:border-amber-500"
                >
                  {GENRES_LIST.map((g) => (
                    <option key={g} value={g}>
                      {g === 'All' ? 'All Genres' : g}
                    </option>
                  ))}
                </select>

                {/* Sorter Selector */}
                <select
                  id="movies-sort-dropdown"
                  value={sortBy}
                  aria-label="Sort Order"
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-1.5 bg-[#111] border border-white/10 rounded-none text-xs font-mono text-white outline-none focus:border-amber-500"
                >
                  <option value="rating">★ Highest Rating</option>
                  <option value="release">📅 Release Year</option>
                  <option value="popularity">🔥 Total Popularity</option>
                </select>
                
                {/* Results count label */}
                <span className="text-[10px] font-mono text-white/40 bg-[#111] px-3 py-1.5 rounded-none border border-white/10">
                  {moviesOnly.length} FILMS AVAILABLE
                </span>
              </div>
            </div>

            {/* Grid of Results */}
            {moviesOnly.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {moviesOnly.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    item={movie}
                    onPlay={(item) => startPlayback(item)}
                    watchlist={watchlist}
                    onToggleWatchlist={toggleWatchlist}
                    onOpenDetails={(item) => setSelectedItemForDetails(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center space-y-4 border border-dashed border-white/10 max-w-xl mx-auto rounded-none p-8 bg-[#111]/10">
                <div className="w-12 h-12 rounded-none border border-white/20 flex items-center justify-center mx-auto text-white/30">
                  <Film className="w-5 h-5" />
                </div>
                <h3 className="text-white font-serif italic text-lg">No movies matched your search parameters</h3>
                <p className="text-xs text-white/50 max-w-xs mx-auto">Try resetting active filters or using alternative keywords.</p>
                <button
                  id="clear-filters-movies"
                  onClick={() => {
                    setSelectedGenre('All');
                    setSearchQuery('');
                  }}
                  className="px-6 py-2.5 border border-white/10 bg-white text-black hover:bg-amber-500 hover:border-amber-500 transition-colors uppercase text-xs font-mono tracking-widest font-bold cursor-pointer rounded-none"
                >
                  RESET FILTERS
                </button>
              </div>
            )}
          </div>
        )}

        {/* Series Library Catalog Page */}
        {activePage === 'series' && !isLoading && (
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 sm:py-12 space-y-10 animate-fade-in" id="series-view">
            
            {/* Catalog Controller panel */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-8">
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl font-serif italic text-white font-light tracking-tight leading-none">
                  Episodic Masterpieces
                </h1>
                <p className="text-xs sm:text-sm text-white/50 font-serif italic">
                  Compelling continuous sagas featuring multi-episode seasons, elegant framing, and rich speculative arcs.
                </p>
              </div>

              {/* Filter controls deck */}
              <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
                <SlidersHorizontal className="w-3.5 h-3.5 text-white/45 mr-1 hidden sm:block" />
                
                {/* Genre Selector dropdown */}
                <select
                  id="series-genre-dropdown"
                  value={selectedGenre}
                  aria-label="Series Genre"
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="px-3 py-1.5 bg-[#111] border border-white/10 rounded-none text-xs font-mono text-white outline-none focus:border-amber-500"
                >
                  {GENRES_LIST.map((g) => (
                    <option key={g} value={g}>
                      {g === 'All' ? 'All Genres' : g}
                    </option>
                  ))}
                </select>

                {/* Sorter Selector */}
                <select
                  id="series-sort-dropdown"
                  value={sortBy}
                  aria-label="Series Sort Order"
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-1.5 bg-[#111] border border-white/10 rounded-none text-xs font-mono text-white outline-none focus:border-amber-500"
                >
                  <option value="rating">★ Highest Rating</option>
                  <option value="release">📅 Release Year</option>
                  <option value="popularity">🔥 Total Popularity</option>
                </select>
                
                {/* Results count label */}
                <span className="text-[10px] font-mono text-white/40 bg-[#111] px-3 py-1.5 rounded-none border border-white/10">
                  {seriesOnly.length} SERIES AVAILABLE
                </span>
              </div>
            </div>

            {/* Grid of Results */}
            {seriesOnly.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {seriesOnly.map((series) => (
                  <MovieCard
                    key={series.id}
                    item={series}
                    onPlay={(item) => startPlayback(item)}
                    watchlist={watchlist}
                    onToggleWatchlist={toggleWatchlist}
                    onOpenDetails={(item) => setSelectedItemForDetails(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center space-y-4 border border-dashed border-white/10 max-w-xl mx-auto rounded-none p-8 bg-[#111]/10">
                <div className="w-12 h-12 rounded-none border border-white/20 flex items-center justify-center mx-auto text-white/30">
                  <Tv className="w-5 h-5" />
                </div>
                <h3 className="text-white font-serif italic text-lg">No episodic releases matched your filter parameters</h3>
                <p className="text-xs text-white/50 max-w-xs mx-auto">Try resetting active filters or using alternative keywords.</p>
                <button
                  id="clear-filters-series"
                  onClick={() => {
                    setSelectedGenre('All');
                    setSearchQuery('');
                  }}
                  className="px-6 py-2.5 border border-white/10 bg-white text-black hover:bg-amber-500 hover:border-amber-500 transition-colors uppercase text-xs font-mono tracking-widest font-bold cursor-pointer rounded-none"
                >
                  RESET FILTERS
                </button>
              </div>
            )}
          </div>
        )}

        {/* Profile and Settings Page */}
        {activePage === 'profile' && !isLoading && (
          <div className="max-w-4xl mx-auto px-6 sm:px-8 py-8 sm:py-12 space-y-12 animate-fade-in" id="profile-view">
            
            {/* Primary Profile details and avatar bento card */}
            <div className="p-6 sm:p-10 rounded-none bg-[#111] border border-white/5 flex flex-col md:flex-row gap-8 items-start md:items-center relative overflow-hidden">
              <div className="absolute right-0 top-0 w-48 h-48 bg-radial-gradient from-amber-500/5 via-transparent to-transparent pointer-events-none rounded-full" />

              {/* Dynamic avatar with change hook */}
              <div className="relative group rounded-none overflow-hidden border border-white/10 hover:border-amber-500 transition duration-300 shrink-0 w-24 h-24">
                <img src={userProfile.avatarUrl} alt="Core Avatar Profile" className="w-full h-full object-cover" />
                <button
                  id="profile-edit-avatar-trigger"
                  onClick={() => setIsEditingProfile(true)}
                  className="absolute inset-0 bg-black/80 flex items-center justify-center text-[10px] font-mono tracking-widest font-bold text-white opacity-0 group-hover:opacity-100 transition cursor-pointer"
                >
                  CHANGE
                </button>
              </div>

              {/* Text metadata */}
              <div className="space-y-4 flex-grow text-left">
                <div className="space-y-1.5">
                  <div className="flex gap-3 items-center flex-wrap">
                    <h2 className="text-3xl font-serif italic text-white font-light">{userProfile.name}</h2>
                    <span className="px-2 py-0.5 border border-amber-500/30 rounded-none font-mono text-[9px] font-bold tracking-widest text-amber-500 bg-amber-500/5 uppercase">
                      ★ SUBSCRIBER PRO
                    </span>
                  </div>
                  <p className="text-xs text-white/40 font-mono tracking-wider">{userProfile.email} • Archive Member since {userProfile.membershipSince}</p>
                </div>

                <div className="flex gap-2.5 flex-wrap">
                  {/* Current Active Plan representation layout */}
                  <div className="px-3.5 py-1.5 bg-black/40 border border-white/10 rounded-none text-[11px] font-mono flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
                    <span>Tier: <strong className="text-white uppercase font-bold tracking-wider">{userProfile.subscriptionTier}</strong></span>
                  </div>

                  <button
                    id="profile-toggle-edit"
                    onClick={() => setIsEditingProfile(!isEditingProfile)}
                    className="px-4 py-1.5 bg-transparent hover:bg-white/5 text-white/85 hover:text-white rounded-none text-[11px] font-mono tracking-wider uppercase cursor-pointer transition border border-white/10"
                  >
                    Edit Credentials
                  </button>
                </div>
              </div>
            </div>

            {/* Profile inline customize panel */}
            <AnimatePresence>
              {isEditingProfile && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-6 rounded-none border border-white/10 bg-[#111] text-left space-y-5 overflow-hidden"
                >
                  <h3 className="font-serif italic text-lg text-white">Adjust Curator Credentials</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono tracking-widest font-semibold text-white/50" htmlFor="profile-username-input">DISPLAY NAME</label>
                      <input
                        id="profile-username-input"
                        type="text"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="w-full px-3 py-2 bg-black border border-white/10 rounded-none text-xs text-white outline-none focus:border-amber-500 font-mono"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-mono tracking-widest font-semibold text-white/50">AVATAR SPECIMEN</label>
                      <div className="flex gap-2">
                        {AVATAR_OPTIONS.map((av) => (
                          <button
                            key={av.name}
                            onClick={() => setEditedAvatar(av.url)}
                            className={`w-9 h-9 rounded-none overflow-hidden border transition cursor-pointer shrink-0 ${
                              editedAvatar === av.url ? 'border-amber-500 scale-105' : 'border-white/10'
                            }`}
                            title={av.name}
                          >
                            <img src={av.url} alt={av.name} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-2 border-t border-white/5">
                    <button
                      id="profile-editor-cancel"
                      onClick={() => setIsEditingProfile(false)}
                      className="px-4 py-1.5 bg-transparent text-white/40 hover:text-white text-[11px] font-mono cursor-pointer tracking-wider uppercase border border-transparent hover:border-white/10"
                    >
                      CANCEL
                    </button>
                    <button
                      id="profile-editor-save"
                      onClick={handleSaveProfile}
                      className="px-6 py-1.5 bg-[#F5F5F5] hover:bg-amber-500 text-black text-[11px] font-mono font-bold cursor-pointer tracking-widest uppercase transition duration-300 rounded-none"
                    >
                      SAVE PROFILE
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Simulated bento metrics for streaming profile stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Statistic Card 1 */}
              <div className="p-5 rounded-none bg-[#111] border border-white/5 flex items-center gap-4 text-left">
                <Clock className="w-6 h-6 text-amber-500 shrink-0" />
                <div>
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">ESTIMATED AIRPLAY</p>
                  <p className="text-xl font-serif italic text-white mt-1">{Math.floor(simulatedMinutesStreamed / 60)} hrs</p>
                  <span className="text-[9px] text-white/30 font-mono tracking-wide">{Math.floor(simulatedMinutesStreamed)} Total Minutes logged</span>
                </div>
              </div>

              {/* Statistic Card 2 */}
              <div className="p-5 rounded-none bg-[#111] border border-white/5 flex items-center gap-4 text-left">
                <Heart className="w-6 h-6 text-amber-500 shrink-0" />
                <div>
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">WATCHLIST INDEX</p>
                  <p className="text-xl font-serif italic text-white mt-1">{watchlist.length} Releases</p>
                  <span className="text-[9px] text-white/30 font-mono tracking-wide">Saved in local repository</span>
                </div>
              </div>

              {/* Statistic Card 3 */}
              <div className="p-5 rounded-none bg-[#111] border border-[#222] flex items-center gap-4 text-left">
                <Sparkles className="w-6 h-6 text-amber-500 shrink-0" />
                <div>
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">TOP PREFERENCE</p>
                  <p className="text-xl font-serif italic text-white mt-1">Science Fiction</p>
                  <span className="text-[9px] text-white/30 font-mono tracking-wide">Curated recommendations</span>
                </div>
              </div>

            </div>

            {/* Custom Subscription Upgrade Pricing Tiers */}
            <div className="space-y-6 text-left border-t border-white/10 pt-10">
              <div className="space-y-2">
                <h3 className="font-serif italic text-2xl text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span>Curation Membership Tiers</span>
                </h3>
                <p className="text-xs text-white/50 max-w-xl font-light">
                  Enhance your viewing experience by unlocking premium bitrates, automatic soundstage decoding, and infinite bookmarks list access.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    tier: 'Free',
                    price: '$0/mo',
                    desc: 'Ad-supported preview archive, standard audio stream, full resolution overlay.',
                    colorSlug: 'border-white/15 bg-transparent'
                  },
                  {
                    tier: 'Silver Cinematic',
                    price: '$9.99/mo',
                    desc: 'Instant unmuted features, ultra HD 2K streams, advanced playback speed selectors.',
                    colorSlug: 'border-white/10 bg-transparent'
                  },
                  {
                    tier: 'Gold Omnipresent',
                    price: '$14.99/mo',
                    desc: 'Atmospheric audio tracks, zero static delays, unlimited curated saving slots.',
                    colorSlug: 'border-amber-500/50 bg-[#111]'
                  }
                ].map((tc) => {
                  const isActive = userProfile.subscriptionTier === tc.tier;
                  return (
                    <div
                      key={tc.tier}
                      id={`price-tier-${tc.tier}`}
                      className={`p-6 rounded-none border flex flex-col justify-between gap-5 text-left transition duration-350 ${
                        isActive ? tc.colorSlug + ' shadow-xl' : 'border-white/5 bg-[#111] hover:bg-black/40'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                          <h4 className="font-serif italic text-md text-white">{tc.tier}</h4>
                          {isActive && (
                            <span className="text-[9px] bg-amber-500/10 border border-amber-500/30 text-amber-500 px-1.5 py-0.5 rounded-none font-mono font-bold tracking-wider">
                              ACTIVE
                            </span>
                          )}
                        </div>
                        <p className="text-3xl font-serif italic text-white font-light">{tc.price}</p>
                        <p className="text-[11px] text-white/50 leading-relaxed font-light font-sans pt-1">{tc.desc}</p>
                      </div>

                      <button
                        id={`pricing-btn-${tc.tier}`}
                        onClick={() => {
                          const updated = { ...userProfile, subscriptionTier: tc.tier as any };
                          setUserProfile(updated);
                          localStorage.setItem('cinematique_profile', JSON.stringify(updated));
                        }}
                        className={`w-full py-2.5 text-[10px] font-mono rounded-none font-bold tracking-widest uppercase transition duration-300 cursor-pointer ${
                          isActive
                            ? 'bg-transparent text-white/50 border border-white/10 cursor-not-allowed'
                            : 'bg-white hover:bg-amber-500 text-black'
                        }`}
                        disabled={isActive}
                      >
                        {isActive ? 'CURRENT PLAN' : 'SELECT PLAN'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed Watchlist Manager with delete row indicators */}
            <div className="space-y-6 text-left border-t border-white/10 pt-10">
              <h3 className="font-serif italic text-2xl text-white">
                Personal Saved Watchlist Catalog
              </h3>

              {watchlist.length > 0 ? (
                <div className="space-y-3">
                  {MEDIA_DATA.filter((m) => watchlist.includes(m.id)).map((item) => (
                    <div
                      key={item.id}
                      id={`watchlist-row-${item.id}`}
                      className="p-3 bg-[#111] border border-white/5 rounded-none flex items-center justify-between gap-4 group hover:border-white/15 transition duration-300"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-10 overflow-hidden shrink-0 bg-black border border-white/10 rounded-none relative">
                          <img src={item.backdropUrl} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-left min-w-0">
                          <h4 className="font-serif italic text-md text-white line-clamp-1 truncate">{item.title}</h4>
                          <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase">
                            {item.releaseYear} • {item.duration}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {/* Stream */}
                        <button
                          id={`watchlist-stream-${item.id}`}
                          onClick={() => startPlayback(item)}
                          className="px-4 py-2 bg-white hover:bg-amber-500 text-black text-[10px] font-mono tracking-widest uppercase font-bold flex items-center gap-1 cursor-pointer transition rounded-none"
                          title="Stream Now"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span className="hidden sm:inline">Stream</span>
                        </button>

                        {/* Delete row */}
                        <button
                          id={`watchlist-remove-${item.id}`}
                          onClick={() => toggleWatchlist(item.id)}
                          className="p-2 border border-white/10 text-white/40 hover:text-amber-500 hover:border-amber-500 transition cursor-pointer rounded-none bg-black/35"
                          title="Delete from Watchlist"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center border border-dashed border-white/10 rounded-none bg-[#111]/30 space-y-4 max-w-lg mx-auto">
                  <Bookmark className="w-8 h-8 text-white/10 mx-auto" />
                  <div className="space-y-1">
                    <p className="text-white/60 font-serif italic text-md">Watchlist empty</p>
                    <p className="text-white/30 text-xs font-light">Browse the library pages to select high-precision titles for your deck.</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </main>

      {/* Floating Dynamic Theater multimedia Overlay Player */}
      <AnimatePresence>
        {activePlayingItem && (
          <TheaterPlayer
            item={activePlayingItem}
            seasonEpisode={activePlayingEpisode}
            onClose={() => {
              setActivePlayingItem(null);
              setActivePlayingEpisode(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating Dynamic Movie Detail Sheet overlay */}
      <AnimatePresence>
        {selectedItemForDetails && (
          <MediaDetailSheet
            item={selectedItemForDetails}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onPlay={(item, ep = null) => {
              // Automatically switch context to streaming overlay inside detail hook
              startPlayback(item, ep);
            }}
            onClose={() => setSelectedItemForDetails(null)}
          />
        )}
      </AnimatePresence>

      {/* Modern Compact Responsive Bottom Nav rail for Mobile Devices */}
      <footer className="fixed bottom-0 inset-x-0 bg-zinc-950/95 border-t border-zinc-900/80 z-30 md:hidden backdrop-blur-md">
        <div className="grid grid-cols-5 py-2.5 px-1 max-w-lg mx-auto">
          {[
            { id: 'home', label: 'Home', icon: <Film className="w-5 h-5 mx-auto" /> },
            { id: 'trending', label: 'Trending', icon: <TrendingUp className="w-5 h-5 mx-auto" /> },
            { id: 'movies', label: 'Movies', icon: <MonitorPlay className="w-5 h-5 mx-auto" /> },
            { id: 'series', label: 'Series', icon: <Tv className="w-5 h-5 mx-auto" /> },
            { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5 mx-auto" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`mobile-nav-${tab.id}`}
              onClick={() => triggerPageWithLoader(tab.id as any)}
              className={`text-center space-y-1 transition cursor-pointer ${
                activePage === tab.id ? 'text-red-500 font-extrabold' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab.icon}
              <p className="text-[9px] font-mono leading-none">{tab.label}</p>
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}
