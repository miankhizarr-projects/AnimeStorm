import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import { getAnimeDetails, getAnimeEpisodes } from '../services/api';
import type { AnimeInfoApiResponse, Episode, Season } from '../types';
import { PageSpinner } from '../components/ui/Spinner';
import { ErrorDisplay } from '../components/ui/ErrorDisplay';
import AnimeCarousel from '../components/shared/AnimeCarousel';

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
);

const BackArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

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

const SeasonsList: React.FC<{ seasons: Season[] }> = ({ seasons }) => {
    const scrollRef = React.useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollAmount = clientWidth * 0.8;
            const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (!seasons || seasons.length <= 1) {
        return null;
    }

    return (
        <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">More Seasons</h2>
              <div className="flex items-center gap-2">
                    <button onClick={() => scroll('left')} className="bg-gray-800/50 hover:bg-gray-700/70 p-2 rounded-full transition-colors duration-200" aria-label="Scroll left">
                        <ChevronLeftIcon />
                    </button>
                    <button onClick={() => scroll('right')} className="bg-gray-800/50 hover:bg-gray-700/70 p-2 rounded-full transition-colors duration-200" aria-label="Scroll right">
                        <ChevronRightIcon />
                    </button>
                </div>
            </div>
            <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
                {seasons.map(season => (
                    <ReactRouterDOM.Link
                        key={season.id}
                        to={`/anime/${season.id}`}
                        className={`relative flex-shrink-0 w-48 h-28 rounded-lg overflow-hidden group border-2 ${
                            season.isCurrent ? 'border-[#ff4e4e]' : 'border-gray-700'
                        }`}
                    >
                        <img src={season.poster} alt={season.name} className="absolute inset-0 w-full h-full object-cover filter blur-sm scale-105 group-hover:scale-110 transition-transform duration-300" />
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                                backgroundSize: '4px 4px'
                            }}
                        />
                        <div className="relative z-10 w-full h-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg text-center px-2">{season.name}</span>
                        </div>
                    </ReactRouterDOM.Link>
                ))}
            </div>
        </section>
    );
};


const DetailsPage: React.FC = () => {
    // FIX: Use namespace import for react-router-dom to resolve module export errors.
    const { animeId } = ReactRouterDOM.useParams<{ animeId: string }>();
    const navigate = ReactRouterDOM.useNavigate();
    const [details, setDetails] = React.useState<AnimeInfoApiResponse['data'] | null>(null);
    const [episodes, setEpisodes] = React.useState<Episode[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [isDescriptionExpanded, setIsDescriptionExpanded] = React.useState(false);

    React.useEffect(() => {
        if (!animeId) {
            setError("Anime ID is missing.");
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                // Promise.all now directly returns the data payloads from the API service.
                const [detailsData, episodesData] = await Promise.all([
                    getAnimeDetails(animeId),
                    getAnimeEpisodes(animeId)
                ]);
                setDetails(detailsData);
                setEpisodes(episodesData.episodes);
            } catch (err) {
                setError("Failed to load anime details. Please try again later.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [animeId]);
    
    const handleWatchNow = () => {
        if (episodes.length > 0 && animeId) {
            const firstEpisodeId = episodes[0].episodeId;
            navigate(`/watch/${animeId}/${encodeURIComponent(firstEpisodeId)}`);
        }
    }

    if (loading) return <PageSpinner />;
    if (error) return <ErrorDisplay message={error} />;
    if (!details) return null;

    const { anime: { info, moreInfo }, recommendedAnimes, seasons } = details;

    return (
        <div className="text-white">
            <div className="relative h-[30vh] sm:h-[40vh] md:h-[50vh] bg-black">
                <img src={info.poster} alt={info.name} className="w-full h-full object-cover object-top opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181a20] to-transparent"></div>
            </div>
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                <div className="flex flex-col md:flex-row gap-8 -mt-16 sm:-mt-24 md:-mt-32 relative z-10">
                    <div className="w-full md:w-1/4 flex-shrink-0">
                        <img src={info.poster} alt={info.name} className="w-48 md:w-full mx-auto aspect-[2/3] object-cover rounded-lg shadow-2xl" />
                         <button onClick={handleWatchNow} className="mt-4 w-full flex items-center justify-center bg-[#ff4e4e] hover:bg-[#ff3b3b] text-white font-bold py-3 px-6 rounded-lg transition duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed" disabled={episodes.length === 0}>
                            <PlayIcon />
                            Watch Now
                        </button>
                    </div>
                    <div className="w-full md:w-3/4 mt-4 md:mt-0 md:relative">
                         <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors text-sm md:absolute md:-top-8 md:left-0">
                            <BackArrowIcon />
                            Go Back
                        </button>
                        <h1 className="text-3xl md:text-5xl font-bold mb-2 text-center md:text-left">{info.name}</h1>
                        
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                            {moreInfo.genres.map(genre => (
                                <span key={genre} className="bg-gray-800 text-gray-300 text-xs font-semibold px-3 py-1 rounded-full">{genre}</span>
                            ))}
                        </div>

                        <p className={`text-gray-300 leading-relaxed ${!isDescriptionExpanded ? 'line-clamp-5' : ''} ${info.description ? 'mb-2' : 'mb-8'}`} dangerouslySetInnerHTML={{ __html: info.description }}></p>
                        {info.description && (
                            <button
                                onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                                className="text-sm font-semibold text-[#ff4e4e] hover:text-[#ff3b3b] mb-8"
                            >
                                {isDescriptionExpanded ? '- Less' : '+ More'}
                            </button>
                        )}
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                            <div><strong className="text-gray-400 block">Type:</strong> {info.stats.type}</div>
                            <div><strong className="text-gray-400 block">Studios:</strong> {moreInfo.studios}</div>
                            {moreInfo.producers && moreInfo.producers.length > 0 && (
                                <div><strong className="text-gray-400 block">Producers:</strong> {moreInfo.producers.join(', ')}</div>
                            )}
                            <div><strong className="text-gray-400 block">Status:</strong> {moreInfo.status}</div>
                            <div><strong className="text-gray-400 block">Aired:</strong> {moreInfo.aired}</div>
                            <div><strong className="text-gray-400 block">Duration:</strong> {info.stats.duration}</div>
                            <div><strong className="text-gray-400 block">Rating:</strong> {info.stats.rating}</div>
                        </div>
                    </div>
                </div>

                {seasons && seasons.length > 0 && (
                    <div className="mt-12">
                        <SeasonsList seasons={seasons} />
                    </div>
                )}
                
                {recommendedAnimes && recommendedAnimes.length > 0 && (
                    <div className="mt-12">
                        <AnimeCarousel title="Recommended for you" animes={recommendedAnimes} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default DetailsPage;