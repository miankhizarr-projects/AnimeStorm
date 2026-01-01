// Base types for reusability
export interface AnimeBase {
  id: string;
  name: string;
  poster: string;
  jname?: string;
  episodes?: {
    sub: number | null;
    dub: number | null;
  };
  type?: string;
}

export interface EpisodeBase {
  number: number;
  title: string;
  isFiller: boolean;
}

// HOME Endpoint Types
export interface SpotlightAnime extends AnimeBase {
  jname: string;
  description: string;
  rank: number;
  otherInfo: string[];
  episodes: {
    sub: number;
    dub: number;
  };
}

export interface TopAiringAnime extends AnimeBase {
  jname: string;
}

export interface UpcomingAnime extends AnimeBase {
  duration: string;
  type: string;
  rating: string;
}

export interface TrendingAnime extends AnimeBase {
  rank: number;
}

export interface HomeApiResponse {
  success: true;
  data: {
    genres: string[];
    latestEpisodeAnimes: AnimeBase[];
    spotlightAnimes: SpotlightAnime[];
    top10Animes: {
      today: (AnimeBase & { rank: number })[];
      month: (AnimeBase & { rank: number })[];
      week: (AnimeBase & { rank: number })[];
    };
    topAiringAnimes: TopAiringAnime[];
    topUpcomingAnimes: UpcomingAnime[];
    trendingAnimes: TrendingAnime[];
    mostPopularAnimes: AnimeBase[];
    mostFavoriteAnimes: AnimeBase[];
    latestCompletedAnimes: AnimeBase[];
  };
}


// SEARCH Endpoint Types
export interface SearchAnime extends AnimeBase {
  duration: string;
  type: string;
  rating: string;
}

export interface SearchOptions {
  q?: string;
  page?: number;
  genres?: string[];
  type?: string;
  sort?: string;
  season?: string;
  language?: string;
  status?: string;
  rated?: string;
  start_date?: string; // yyyy-mm-dd
  end_date?: string; // yyyy-mm-dd
  score?: string;
}

export interface SearchApiResponse {
  success: true;
  data: {
    animes: SearchAnime[];
    mostPopularAnimes: AnimeBase[];
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    searchQuery: string;
  };
}

// GENRE Endpoint Types
export interface GenreApiResponse {
  success: true;
  data: {
    animes: SearchAnime[];
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
  };
}

// ANIME_INFO Endpoint Types
export interface PromotionalVideo {
  title?: string;
  source?: string;
  thumbnail?: string;
}

export interface Character {
  id: string;
  poster: string;
  name: string;
  cast: string;
}

export interface CharacterVoiceActor {
  character: Character;
  voiceActor: Character;
}

export interface DetailedAnimeInfo {
  id: string;
  name: string;
  poster: string;
  description: string;
  stats: {
    rating: string;
    quality: string;
    episodes: {
      sub: number;
      dub: number;
    };
    type: string;
    duration: string;
  };
  promotionalVideos: PromotionalVideo[];
  characterVoiceActor: CharacterVoiceActor[];
}

export interface MoreAnimeInfo {
  aired: string;
  genres: string[];
  status: string;
  studios: string;
  producers?: string[];
  duration: string;
  japanese?: string;
  jname?: string;
}

export interface Season {
  id: string;
  name: string;
  title: string;
  poster: string;
  isCurrent: boolean;
}

export interface AnimeInfoApiResponse {
  success: true;
  data: {
    anime: {
      info: DetailedAnimeInfo;
      moreInfo: MoreAnimeInfo;
    };
    mostPopularAnimes: AnimeBase[];
    recommendedAnimes: SearchAnime[];
    relatedAnimes: SearchAnime[];
    seasons: Season[];
  };
}

// ANIME_EPISODES Endpoint Types
export interface Episode extends EpisodeBase {
  episodeId: string;
}

export interface EpisodesApiResponse {
  success: true;
  data: {
    totalEpisodes: number;
    episodes: Episode[];
  };
}

// EPISODE_SERVERS Endpoint Types
export interface EpisodeServer {
  serverId: number;
  serverName: string;
}

export interface EpisodeServersApiResponse {
  success: true;
  data: {
    episodeId: string;
    episodeNo: number;
    sub: EpisodeServer[];
    dub: EpisodeServer[];
    raw: EpisodeServer[];
  };
}

// EPISODE_SOURCES Endpoint Types
export interface EpisodeSource {
  url: string;
  isM3U8: boolean;
  quality?: string;
}

export interface Subtitle {
  lang: string;
  url: string;
}

export interface EpisodeTimeStamps {
  start: number;
  end: number;
}

export interface EpisodeSourcesApiResponse {
  success: true;
  data: {
    headers: {
      Referer: string;
      "User-Agent": string;
    };
    sources: EpisodeSource[];
    subtitles: Subtitle[];
    intro?: EpisodeTimeStamps;
    outro?: EpisodeTimeStamps;
    anilistID: number | null;
    malID: number | null;
  };
}

// SCHEDULE Endpoint Types
export interface ScheduledAnime {
  id: string;
  jname: string;
  name: string;
  time: string;
}

export interface ScheduleApiResponse {
  success: true;
  data: {
    scheduledAnimes: ScheduledAnime[];
  };
}

// AZ_LIST Endpoint Types
export interface AzListApiResponse {
  success: true;
  data: {
    animes: SearchAnime[];
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
  };
}