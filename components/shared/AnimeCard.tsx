import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import type { AnimeBase } from '../../types';

interface AnimeCardProps {
    anime: AnimeBase & { duration?: string; rating?: string };
}

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
)

const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
    return (
        <ReactRouterDOM.Link to={`/anime/${anime.id}`} className="block group">
            <div className="relative aspect-[2/3] bg-gray-800 rounded-lg overflow-hidden">
                <img src={anime.poster} alt={anime.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <PlayIcon />
                </div>
                {anime.rating?.includes('18+') && (
                    <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                        18+
                    </div>
                )}
                <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
                     {anime.episodes?.sub && (
                        <span className="flex items-center bg-[#aef3b8]/80 text-gray-900 px-1.5 py-0.5 rounded text-xs font-semibold backdrop-blur-sm">
                            CC {anime.episodes.sub}
                        </span>
                    )}
                    {anime.episodes?.dub && (
                         <span className="flex items-center bg-[#aef3b8]/80 text-gray-900 px-1.5 py-0.5 rounded text-xs font-semibold backdrop-blur-sm">
                            {anime.episodes.dub}
                        </span>
                    )}
                </div>
            </div>
            <div className="mt-2">
                <h3 className="text-white text-sm font-bold truncate group-hover:text-[#ff4e4e] transition-colors">{anime.name}</h3>
                <div className="text-xs text-gray-400 mt-1 flex items-center">
                    <span>{anime.type}</span>
                    {anime.type && anime.duration && <span className="mx-1.5 text-gray-600">•</span>}
                    <span>{anime.duration}</span>
                </div>
            </div>
        </ReactRouterDOM.Link>
    );
};

export default AnimeCard;