import * as React from 'react';
// FIX: Corrected the type import from 'Anime' to 'AnimeBase' as 'Anime' is not an exported type.
import type { AnimeBase } from '../../types';
import AnimeCard from './AnimeCard';

interface AnimeCarouselProps {
    title: string;
    animes: (AnimeBase & { duration?: string; rating?: string; })[];
}

const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const AnimeCarousel: React.FC<AnimeCarouselProps> = ({ title, animes }) => {
    const scrollRef = React.useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <section className="mb-12">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-[#d182e8]">{title}</h2>
                <div className="flex items-center gap-2">
                    <button onClick={() => scroll('left')} className="bg-gray-800/50 hover:bg-gray-700/70 p-2 rounded-full transition-colors duration-200">
                        <ChevronLeftIcon />
                    </button>
                    <button onClick={() => scroll('right')} className="bg-gray-800/50 hover:bg-gray-700/70 p-2 rounded-full transition-colors duration-200">
                        <ChevronRightIcon />
                    </button>
                </div>
            </div>
            <div ref={scrollRef} className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                {animes.map(anime => (
                    <div key={anime.id} className="flex-shrink-0 w-36 sm:w-40 md:w-48">
                        <AnimeCard anime={anime} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AnimeCarousel;