export type MediaType = 'movie' | 'series';

export interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  overview: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
}

export interface Season {
  seasonNumber: number;
  episodes: Episode[];
}

export interface MediaItem {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  backdropUrl: string;
  posterUrl: string;
  videoUrl: string;
  type: MediaType;
  releaseYear: number;
  duration: string; // "2h 15m" for movies, "8 Episodes" for series
  rating: number; // e.g. 8.7
  maturityRating: string; // "PG-13", "R", "TV-MA"
  genres: string[];
  trendingRank?: number;
  cast: string[];
  director?: string;
  creator?: string;
  seasons?: Season[];
  viewsCount?: string;
  likesCount?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  subscriptionTier: 'Free' | 'Silver Cinematic' | 'Gold Omnipresent';
  membershipSince: string;
  favoriteGenres: string[];
  watchHistory: string[]; // MediaItem ids
  watchlist: string[]; // MediaItem ids
}
