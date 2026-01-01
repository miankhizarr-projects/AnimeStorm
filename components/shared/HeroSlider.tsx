import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import type { SpotlightAnime } from '../../types';

interface HeroSliderProps {
    animes: SpotlightAnime[];
}

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
);
const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
);
const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
);


const HeroSlider: React.FC<HeroSliderProps> = ({ animes }) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);

    const nextSlide = React.useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === animes.length - 1 ? 0 : prevIndex + 1));
    }, [animes.length]);

    const prevSlide = () => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? animes.length - 1 : prevIndex - 1));
    };

    React.useEffect(() => {
        const slideInterval = setInterval(nextSlide, 7000);
        return () => clearInterval(slideInterval);
    }, [nextSlide]);

    if (!animes || animes.length === 0) {
        return <div className="h-[75vh] bg-gray-900 flex items-center justify-center">Loading...</div>;
    }

    const activeAnime = animes[currentIndex];

    return (
        <div className="relative w-full h-[50vh] md:h-[75vh] overflow-hidden">
            {animes.map((anime, index) => (
                <div key={anime.id} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                    <img src={anime.poster} alt={anime.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
                </div>
            ))}

            <div className="relative z-10 h-full flex items-center max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-md lg:max-w-xl text-white">
                    <p className="text-[#ff4e4e] font-semibold mb-2">#{activeAnime.rank} Spotlight</p>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 line-clamp-2">{activeAnime.name}</h1>
                    <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-gray-300 text-sm mb-4">
                        {activeAnime.otherInfo.map(info => <span key={info}>{info}</span>)}
                        <span>Sub: {activeAnime.episodes.sub}</span>
                        {activeAnime.episodes.dub > 0 && <span>Dub: {activeAnime.episodes.dub}</span>}
                    </div>
                    <p className="text-gray-300 mb-6 line-clamp-3">{activeAnime.description}</p>
                    <div className="flex items-center gap-4">
                        <ReactRouterDOM.Link to={`/anime/${activeAnime.id}`} className="flex items-center justify-center bg-[#ff4e4e] hover:bg-[#ff3b3b] text-white font-bold py-3 px-6 rounded-full transition duration-300">
                            <PlayIcon />
                            Watch Now
                        </ReactRouterDOM.Link>
                        <ReactRouterDOM.Link to={`/anime/${activeAnime.id}`} className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-6 rounded-full transition duration-300 hidden sm:block">
                            Details
                        </ReactRouterDOM.Link>
                    </div>
                </div>
            </div>

            <div className="absolute z-20 right-4 sm:right-8 bottom-4 sm:bottom-8 flex flex-col gap-2">
                <button onClick={prevSlide} className="bg-white/10 hover:bg-white/20 p-2 sm:p-3 rounded-md transition-colors"><ChevronLeftIcon /></button>
                <button onClick={nextSlide} className="bg-white/10 hover:bg-white/20 p-2 sm:p-3 rounded-md transition-colors"><ChevronRightIcon /></button>
            </div>
        </div>
    );
};

export default HeroSlider;