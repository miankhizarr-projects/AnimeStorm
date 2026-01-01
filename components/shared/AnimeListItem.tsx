import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import type { AnimeBase } from '../../types';

const MicIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
    <path d="M7 4a3 3 0 016 0v6a3 3 0 11-6 0V4z" />
    <path fillRule="evenodd" d="M5.5 10.5A2.5 2.5 0 008 13h4a2.5 2.5 0 002.5-2.5V4a5 5 0 00-10 0v6.5zM3 10a1 1 0 00-1 1v1a1 1 0 001 1h1v-3H3zM17 10a1 1 0 00-1 1v1a1 1 0 001 1h1v-3h-1z" clipRule="evenodd" />
  </svg>
);


interface AnimeListItemProps {
    anime: AnimeBase;
}

const AnimeListItem: React.FC<AnimeListItemProps> = ({ anime }) => {
    return (
        <ReactRouterDOM.Link to={`/anime/${anime.id}`} className="flex items-center space-x-4 py-3 group">
            <img src={anime.poster} alt={anime.name} className="w-16 h-24 object-cover rounded-md flex-shrink-0 group-hover:scale-105 transition-transform duration-300" />
            <div className="flex-grow overflow-hidden min-w-0">
                <h3 className="text-white font-semibold truncate group-hover:text-[#f5c2e7] transition-colors">{anime.name}</h3>
                <div className="flex items-center text-xs text-gray-400 mt-2 flex-wrap gap-2">
                    {anime.episodes?.sub && (
                        <span className="flex items-center bg-[#a6e3a1]/20 text-[#a6e3a1] px-2 py-0.5 rounded-md font-bold">
                            <span className="text-xs font-bold mr-1.5">CC</span>
                            {anime.episodes.sub}
                        </span>
                    )}
                    {anime.episodes?.dub && (
                        <span className="flex items-center bg-[#89b4fa]/20 text-[#89b4fa] px-2 py-0.5 rounded-md font-bold">
                            <MicIcon />
                            <span className="ml-1">{anime.episodes.dub}</span>
                        </span>
                    )}
                    {anime.type && (
                        <>
                            <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                            <span>{anime.type}</span>
                        </>
                    )}
                </div>
            </div>
        </ReactRouterDOM.Link>
    );
};

export default AnimeListItem;