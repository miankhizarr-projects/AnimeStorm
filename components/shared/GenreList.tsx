import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';

interface GenreListProps {
    genres: string[];
}

const GenreList: React.FC<GenreListProps> = ({ genres }) => {
    // Split genres into three roughly equal rows for the carousel
    const genresPerRow = Math.ceil(genres.length / 3);
    const rows = [
        genres.slice(0, genresPerRow),
        genres.slice(genresPerRow, genresPerRow * 2),
        genres.slice(genresPerRow * 2)
    ];
    
    // Configuration for each row's animation direction and speed
    const rowConfigs = [
        { animation: 'animate-scroll-left', duration: '40s' }, // Row 1: Right to Left
        { animation: 'animate-scroll-right', duration: '50s' },// Row 2: Left to Right
        { animation: 'animate-scroll-left', duration: '45s' }, // Row 3: Right to Left
    ];

    return (
        <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Genres</h2>
            {/* The "group" class on this container allows pausing all animations on hover */}
            <div className="group flex flex-col gap-3 overflow-hidden py-4">
                {rows.map((rowGenres, rowIndex) => (
                    // Each row is a flex container for the two animating blocks
                    <div key={rowIndex} className="flex">
                        {/* We render two identical, animating blocks of genres next to each other to create the seamless loop */}
                        <div 
                            className={`flex-shrink-0 flex items-center group-hover:[animation-play-state:paused] ${rowConfigs[rowIndex].animation}`}
                            style={{ animationDuration: rowConfigs[rowIndex].duration }}
                        >
                            {rowGenres.map((genre, index) => (
                                <ReactRouterDOM.Link
                                    key={`${genre}-${index}-1`}
                                    to={`/?genres=${encodeURIComponent(genre)}`}
                                    className="flex-shrink-0 bg-[#2a2d36] hover:bg-[#ff4e4e] hover:text-white text-gray-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors mx-1.5 whitespace-nowrap"
                                >
                                    {genre}
                                </ReactRouterDOM.Link>
                            ))}
                        </div>
                        <div 
                            className={`flex-shrink-0 flex items-center group-hover:[animation-play-state:paused] ${rowConfigs[rowIndex].animation}`}
                            style={{ animationDuration: rowConfigs[rowIndex].duration }}
                            aria-hidden="true" // Hide the duplicated content from screen readers
                        >
                            {rowGenres.map((genre, index) => (
                                <ReactRouterDOM.Link
                                    key={`${genre}-${index}-2`}
                                    to={`/?genres=${encodeURIComponent(genre)}`}
                                    className="flex-shrink-0 bg-[#2a2d36] hover:bg-[#ff4e4e] hover:text-white text-gray-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors mx-1.5 whitespace-nowrap"
                                    tabIndex={-1} // Prevent tabbing to duplicated links
                                >
                                    {genre}
                                </ReactRouterDOM.Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default GenreList;
