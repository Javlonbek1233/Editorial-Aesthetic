import { MediaItem } from '../types';

export const MEDIA_DATA: MediaItem[] = [
  {
    id: 'cyberpunk-2099',
    title: 'CHRONO_POINT: 2099',
    tagline: 'Time is the currency of the neon underworld.',
    overview: 'In a rain-drenched cyberpunk metropolis governed by ruthless cyber-corps, a rogue netrunner discovers a quantum anomaly chip capable of rewriting physical history. Pursued by cybernetic mercenaries, she must decide whether to save her lost partner or crash the planetary neural mainframe.',
    backdropUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    type: 'movie',
    releaseYear: 2025,
    duration: '2h 14m',
    rating: 8.9,
    maturityRating: 'R',
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    trendingRank: 1,
    cast: ['Elena Vasquez', 'Marcus Vance', 'Kaelen Thorne'],
    director: 'Denis Villeneuve K.',
    viewsCount: '12.4M',
    likesCount: '945K'
  },
  {
    id: 'cosmic-darkness',
    title: 'AETHERIS: THE DARK EXPONSE',
    tagline: 'In the deafening silence of deep space, our demons await.',
    overview: 'A deep-space colonization vessel loses all contact with Earth after traversing a colossal, uncharted solar rift. The remaining crew discovers that something has slipped past their deflector shields—a sentient dark-matter construct that feeds on their psychological insecurities.',
    backdropUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    type: 'movie',
    releaseYear: 2026,
    duration: '2h 35m',
    rating: 9.2,
    maturityRating: 'PG-13',
    genres: ['Sci-Fi', 'Adventure', 'Mystery'],
    trendingRank: 2,
    cast: ['Jonathan Aris', 'Chloe Zhao', 'Idris Elba (Simulated)'],
    director: 'Christopher Nolan III',
    viewsCount: '15.8M',
    likesCount: '1.2M'
  },
  {
    id: 'sabre-shield',
    title: 'SABRE & SHIELD: RECKONING',
    tagline: 'Loyalty beats heavy steel.',
    overview: 'An epic fantasy showdown where a dishonored knight returns to the sovereign lands to protect an orphaned girl whose lineage holds the master key to the hidden citadel of dragons. He will stand alone against the Black Battalion in a saga of swords, shields, and ancient magic.',
    backdropUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    type: 'movie',
    releaseYear: 2024,
    duration: '2h 21m',
    rating: 8.6,
    maturityRating: 'R',
    genres: ['Action', 'Adventure', 'Fantasy'],
    trendingRank: 3,
    cast: ['Richard Madden', 'Florence Pugh', 'Viggo Mortensen'],
    director: 'Ridley Scott II',
    viewsCount: '8.1M',
    likesCount: '512K'
  },
  {
    id: 'dustlands',
    title: 'DUSTLANDS',
    tagline: 'Water is thicker than blood.',
    overview: 'Searing desert heat, customized battle cruisers, and water wars. This dark series tracks a family attempting to trek across the toxic salt plains of North America in search of the rumored Oasis—the last fresh aquifers on the hemisphere.',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    type: 'series',
    releaseYear: 2025,
    duration: '1 Season',
    rating: 8.8,
    maturityRating: 'TV-MA',
    genres: ['Thriller', 'Drama', 'Action'],
    trendingRank: 4,
    cast: ['Pedro Pascal (Simulated)', 'Zendaya (Simulated)', 'Austin Butler'],
    creator: 'George Miller IV',
    viewsCount: '21.2M',
    likesCount: '2.1M',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          {
            id: 'dl-s1-e1',
            episodeNumber: 1,
            title: 'Salt and Sand',
            overview: 'The water reserve of Sector 9 drops to critical levels, prompting the Miller family to plan their illegal departure.',
            duration: '52m',
            thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
          },
          {
            id: 'dl-s1-e2',
            episodeNumber: 2,
            title: 'The Iron Convoy',
            overview: 'Ambushed by the Scrapper Outlaws, the Millers must sacrifice their secondary buggy to maintain traction.',
            duration: '48m',
            thumbnailUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
          },
          {
            id: 'dl-s1-e3',
            episodeNumber: 3,
            title: 'Rift Valley Protocol',
            overview: 'Trapping themselves in a narrow obsidian canyon, the team orchestrates a high-risk landslide to block pursuit.',
            duration: '61m',
            thumbnailUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=600&q=80',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
          }
        ]
      }
    ]
  },
  {
    id: 'echoes-grid',
    title: 'ECHOES OF THE GRID',
    tagline: 'What if your life was just a localized routine code?',
    overview: 'A brilliant mathematical researcher figures out that small geographical glitch markers exist around major coastal cities. These glitches allow physical matter to be compiled and transported—but crossing through triggers terminal structural decomposition of memory.',
    backdropUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    type: 'series',
    releaseYear: 2026,
    duration: '2 Seasons',
    rating: 9.4,
    maturityRating: 'TV-MA',
    genres: ['Sci-Fi', 'Mystery', 'Drama'],
    trendingRank: 5,
    cast: ['Cillian Murphy', 'Ana de Armas', 'Dev Patel'],
    creator: 'Lana Wachowski',
    viewsCount: '34.5M',
    likesCount: '4.8M',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          {
            id: 'eg-s1-e1',
            episodeNumber: 1,
            title: 'Line 2049',
            overview: 'A software engineer discovers duplicates of his neighbors executing identical behaviors on opposite ends of the city.',
            duration: '45m',
            thumbnailUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=600&q=80',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
          },
          {
            id: 'eg-s1-e2',
            episodeNumber: 2,
            title: 'Memory Leaks',
            overview: 'When his past wife reappears with zero aging but complete amnesia, she holds a device marked with anomalous codes.',
            duration: '50m',
            thumbnailUrl: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=600&q=80',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
          }
        ]
      }
    ]
  },
  {
    id: 'forza-velocity',
    title: 'FORZA VELOCITY',
    tagline: 'Break rules, break limits, but never lift off.',
    overview: 'An undercover detective infiltrates an elite international outlaw hypercar street racing syndicate. Straddling the threshold between justice and high-octane speed, he finds himself mesmerized by the radical philosophy of velocity.',
    backdropUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    type: 'movie',
    releaseYear: 2025,
    duration: '1h 58m',
    rating: 8.1,
    maturityRating: 'PG-13',
    genres: ['Action', 'Thriller'],
    trendingRank: 6,
    cast: ['Paul Walker (legacy homage)', 'Vin Diesel V', 'Paul Mescal'],
    director: 'Justin Lin',
    viewsCount: '9.4M',
    likesCount: '610K'
  },
  {
    id: 'roots-infinity',
    title: 'ROOTS OF INFINITY',
    tagline: 'Witness nature reclaim its sovereign throne.',
    overview: 'An unparalleled nature fantasy travelogue following the awakening of colossal ancient elemental flora entities that dormant for millennia beneath deep ocean trenches and ancient forests. They begin slowly sprouting across global capitals, resetting Earth\'s thermodynamic balance.',
    backdropUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    type: 'movie',
    releaseYear: 2024,
    duration: '2h 10m',
    rating: 8.5,
    maturityRating: 'G',
    genres: ['Fantasy', 'Documentary', 'Adventure'],
    cast: ['David Attenborough (Simulated)', 'Emma Watson', 'John Boyega'],
    director: 'Mimi Leder & Ron Fricke',
    viewsCount: '5.2M',
    likesCount: '340K'
  },
  {
    id: 'whispering-shadows',
    title: 'WHISPERING SHADOWS',
    tagline: 'We are never truly alone in our silence.',
    overview: 'A psychological thriller centered on an internationally acclaimed cellist who retreats to an isolated Scandinavian mountain cabin to finish her magnum opus. But as night temperature plunges, she begins hearing precise duets of her music mirrored on the acoustic beams of the loft.',
    backdropUrl: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1920&q=80',
    posterUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    type: 'movie',
    releaseYear: 2026,
    duration: '1h 49m',
    rating: 7.9,
    maturityRating: 'R',
    genres: ['Thriller', 'Mystery', 'Drama'],
    cast: ['Elizabeth Debicki', 'Gustaf Skarsgård', 'Noomi Rapace'],
    director: 'Robert Eggers',
    viewsCount: '4.6M',
    likesCount: '295K'
  }
];

export const GENRES_LIST = ['All', 'Sci-Fi', 'Action', 'Thriller', 'Adventure', 'Mystery', 'Fantasy', 'Drama', 'Documentary'];
