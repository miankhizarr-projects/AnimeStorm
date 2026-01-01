import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import type { AnimeBase } from '../../types';
import AnimeListItem from './AnimeListItem';

interface AnimeListProps {
    title: string;
    animes: AnimeBase[];
}

const ArrowRightIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
);


const AnimeList: React.FC<AnimeListProps> = ({ title, animes }) => {
    // Show only the top 5 animes as in the image
    const animesToShow = animes.slice(0, 5);

    const getViewMoreLink = () => {
        switch (title) {
            case 'Top Airing':
                return '/category/top-airing';
            case 'Most Popular':
                return '/category/most-popular';
            case 'Most Favorite':
                return '/category/most-favorite';
            case 'Latest Completed':
                return '/category/completed';
            default:
                // Default to a general browse page if title doesn't match
                return '/search';
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-[#f5c2e7] mb-4">{title}</h2>
            <div className="flex flex-col">
                {animesToShow.map((anime, index) => (
                    <div key={anime.id} className={`${index < animesToShow.length - 1 ? 'border-b border-gray-800' : ''}`}>
                        <AnimeListItem anime={anime} />
                    </div>
                ))}
            </div>
            <ReactRouterDOM.Link to={getViewMoreLink()} className="text-gray-400 hover:text-white transition-colors mt-4 flex items-center justify-start text-sm font-medium">
                View more <ArrowRightIcon />
            </ReactRouterDOM.Link>
        </div>
    );
};

export default AnimeList;