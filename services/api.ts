
import type { HomeApiResponse, SearchApiResponse, AnimeInfoApiResponse, EpisodesApiResponse, EpisodeServersApiResponse, EpisodeSourcesApiResponse, ScheduleApiResponse, SearchOptions, GenreApiResponse, AzListApiResponse } from '../types';

/**
 * CONFIGURATION & SENSITIVE DATA
 * 
 * To keep your application secure and maintainable, sensitive API endpoints and proxies 
 * should be managed via environment variables. 
 * 
 * 1. BASE_API: This is the URL of your HiAnime API instance. 
 *    You can find various open-source implementations on GitHub (search for "hianime api").
 *    Example: 'https://your-hianime-api.vercel.app/api/v2/hianime'
 * 
 * 2. CORS_PROXY: This is used to bypass Cross-Origin Resource Sharing restrictions.
 *    A common way to get this is by deploying a Cloudflare Worker or using a service like 'cors-anywhere'.
 *    Example: 'https://your-cors-proxy.workers.dev/'
 * 
 * SETUP INSTRUCTIONS:
 * - Create a `.env` file in your project root.
 * - Add the following lines:
 *   VITE_BASE_API=https://your-api-url.com
 *   VITE_CORS_PROXY=https://your-proxy-url.com/
 */

// Fetching configurations from environment variables
// FALLBACKS: We use placeholders to remind the developer to configure their own.
const BASE_API = (import.meta as any).env?.VITE_BASE_API || 'ENTER_YOUR_API_URL_HERE';
const CORS_PROXY = (import.meta as any).env?.VITE_CORS_PROXY || ''; 

// The combined URL used for all requests
const API_URL = CORS_PROXY + BASE_API;


const API_ENDPOINTS = {
  HOME: '/home',
  SEARCH: '/search',
  GENRE: '/genre',
  CATEGORY: '/category',
  ANIME_INFO: '/anime',
  ANIME_EPISODES: '/episodes',
  EPISODE_SERVERS: '/episode/servers',
  EPISODE_SOURCES: '/episode/sources',
  SCHEDULE: '/schedule',
  AZ_LIST: '/azlist'
};

/**
 * Generic fetch function to interact with the HiAnime API.
 * It handles the 'data' wrapping commonly used in these API responses.
 */
async function apiFetch<T extends { data: any }>(endpoint: string): Promise<T['data']> {
  // Check if the API URL is still a placeholder
  if (BASE_API === 'ENTER_YOUR_API_URL_HERE') {
    console.error("API Error: BASE_API is not configured. Please check services/api.ts or your .env file.");
    throw new Error("API configuration missing.");
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`);
    if (!response.ok) {
        const errorBody = await response.text();
        console.error(`API Error Response for ${endpoint}:`, errorBody);
        throw new Error(`HTTP error! status: ${response.status} for endpoint: ${endpoint}`);
    }
    const jsonResponse = await response.json() as T;
    
    if ('data' in jsonResponse) {
        return jsonResponse.data;
    }

    console.error(`API response for ${endpoint} is missing the 'data' property.`, jsonResponse);
    throw new Error(`Invalid API response structure for endpoint: ${endpoint}`);

  } catch (error) {
    console.error(`Failed to fetch from endpoint ${endpoint}:`, error);
    throw error;
  }
}

export const getHomeData = async (category?: string): Promise<HomeApiResponse['data']> => {
    let endpoint = API_ENDPOINTS.HOME;
    if (category) {
        endpoint += `?${category}`;
    }
    return apiFetch<HomeApiResponse>(endpoint);
};

export const getAnimesByCategory = async (category: string, page: number): Promise<GenreApiResponse['data']> => {
    const endpoint = `${API_ENDPOINTS.CATEGORY}/${category}?page=${page}`;
    return apiFetch<GenreApiResponse>(endpoint);
};

export const searchAnime = async (options: SearchOptions): Promise<SearchApiResponse['data']> => {
    const params = new URLSearchParams();
    if (options.q) params.append('q', options.q);
    if (options.page) params.append('page', options.page.toString());
    if (options.genres && options.genres.length > 0) params.append('genres', options.genres.join(','));
    if (options.type) params.append('type', options.type);
    if (options.sort) params.append('sort', options.sort);
    if (options.season) params.append('season', options.season);
    if (options.language) params.append('language', options.language);
    if (options.status) params.append('status', options.status);
    if (options.rated) params.append('rated', options.rated);
    if (options.start_date) params.append('start_date', options.start_date);
    if (options.end_date) params.append('end_date', options.end_date);
    if (options.score) params.append('score', options.score);

    const endpoint = `${API_ENDPOINTS.SEARCH}?${params.toString()}`;
    return apiFetch<SearchApiResponse>(endpoint);
};

export const getAnimesByGenre = async (genreName: string, page: number): Promise<GenreApiResponse['data']> => {
    const endpoint = `${API_ENDPOINTS.GENRE}/${encodeURIComponent(genreName)}?page=${page}`;
    return apiFetch<GenreApiResponse>(endpoint);
};

export const getAzList = async (sortOption: string, page: number): Promise<AzListApiResponse['data']> => {
    const endpoint = `${API_ENDPOINTS.AZ_LIST}/${encodeURIComponent(sortOption)}?page=${page}`;
    return apiFetch<AzListApiResponse>(endpoint);
};

export const getAnimeDetails = async (animeId: string): Promise<AnimeInfoApiResponse['data']> => {
    return apiFetch<AnimeInfoApiResponse>(`${API_ENDPOINTS.ANIME_INFO}/${animeId}`);
};

export const getAnimeEpisodes = async (animeId: string): Promise<EpisodesApiResponse['data']> => {
    return apiFetch<EpisodesApiResponse>(`${API_ENDPOINTS.ANIME_INFO}/${animeId}/episodes`);
};

export const getEpisodeServers = async (episodeId: string): Promise<EpisodeServersApiResponse['data']> => {
    return apiFetch<EpisodeServersApiResponse>(`${API_ENDPOINTS.EPISODE_SERVERS}?animeEpisodeId=${encodeURIComponent(episodeId)}`);
};

export const getEpisodeSources = async (episodeId: string, serverName: string, category: 'sub' | 'dub' | 'raw'): Promise<EpisodeSourcesApiResponse['data']> => {
    const endpoint = `${API_ENDPOINTS.EPISODE_SOURCES}?animeEpisodeId=${encodeURIComponent(episodeId)}&server=${encodeURIComponent(serverName)}&category=${category}`;
    return apiFetch<EpisodeSourcesApiResponse>(endpoint);
};

export const getSchedule = async (date: string): Promise<ScheduleApiResponse['data']> => {
    return apiFetch<ScheduleApiResponse>(`${API_ENDPOINTS.SCHEDULE}?date=${date}`);
};
