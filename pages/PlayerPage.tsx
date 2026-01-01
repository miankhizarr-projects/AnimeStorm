import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import { getEpisodeServers, getAnimeEpisodes, getAnimeDetails, getSchedule } from '../services/api';
import type { Episode, AnimeInfoApiResponse, EpisodeServersApiResponse, ScheduledAnime, Season } from '../types';
import { Spinner, PageSpinner } from '../components/ui/Spinner';
import { ErrorDisplay } from '../components/ui/ErrorDisplay';

type ServerCategory = 'sub' | 'dub';

// START: Icon Components
const SearchIcon: React.FC = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
);
const PlayCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
    </svg>
);
const CcIcon: React.FC = () => <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M18 3H2a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V5a2 2 0 00-2-2zM4.5 12.5a1 1 0 110-2 1 1 0 010 2zm3 0a1 1 0 110-2 1 1 0 010 2zm3 0a1 1 0 110-2 1 1 0 010 2zm3 0a1 1 0 110-2 1 1 0 010 2z"></path></svg>;
const DubIcon: React.FC = () => <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7 4a3 3 0 016 0v6a3 3 0 11-6 0V4zm5 10.5a.5.5 0 01.5.5v2a.5.5 0 01-1 0v-2a.5.5 0 01.5-.5zM5 10.5a.5.5 0 00-.5.5v2a.5.5 0 001 0v-2a.5.5 0 00-.5-.5zM10 18a5 5 0 005-5h-1a4 4 0 01-4 4V13a1 1 0 10-2 0v4a4 4 0 01-4-4H2a5 5 0 005 5z" clipRule="evenodd"></path></svg>;
const RocketIcon: React.FC = () => <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>;
const CloseIcon: React.FC = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>;
const MenuIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" /></svg>;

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
// END: Icon Components

const SeasonsList: React.FC<{ seasons: Season[]; title?: string }> = ({ seasons, title = "More Seasons" }) => {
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
        <section className="mt-2">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">{title}</h2>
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
                        className={`relative flex-shrink-0 w-40 h-24 rounded-lg overflow-hidden group border-2 ${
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
                            <span className="text-white font-bold text-base text-center px-2">{season.name}</span>
                        </div>
                    </ReactRouterDOM.Link>
                ))}
            </div>
        </section>
    );
};


interface EpisodeListProps {
  episodes: Episode[];
  animeId: string;
  currentEpisodeId: string;
  className?: string;
  seasons: Season[];
}

const EpisodeListOriginal: React.FC<EpisodeListProps> = ({ episodes, animeId, currentEpisodeId, className = '', seasons }) => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const filteredEpisodes = episodes.filter(ep => 
        ep.number.toString().includes(searchTerm) || 
        ep.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`bg-[#1a1c23] rounded-lg p-4 h-full flex flex-col ${className}`}>
            <h3 className="text-xl font-bold mb-4">List of episodes:</h3>
            <div className="relative mb-4">
                <input
                    type="text"
                    placeholder="Number of Ep"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-[#101117] border border-gray-700 rounded-md py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#e83d84]"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon />
                </div>
            </div>
            <div className="flex-grow overflow-y-auto pr-2 scrollbar-hide">
                <div className="space-y-2">
                    {filteredEpisodes.map(ep => (
                        <ReactRouterDOM.Link
                            key={ep.episodeId}
                            to={`/watch/${animeId}/${encodeURIComponent(ep.episodeId)}`}
                            className={`flex items-center p-3 rounded-md transition-colors duration-200 text-sm ${currentEpisodeId === ep.episodeId ? 'bg-[#101117] border-l-2 border-[#e83d84]' : 'bg-[#2a2d36] hover:bg-[#3c404d]'}`}
                        >
                            <span className="font-semibold mr-4 text-gray-400 w-8 text-center">{ep.number}</span>
                            <span className="flex-grow text-white truncate">{ep.title}</span>
                            {currentEpisodeId === ep.episodeId && <PlayCircleIcon />}
                        </ReactRouterDOM.Link>
                    ))}
                </div>
            </div>
            <div className="pt-2 border-t border-gray-800/50 mt-4">
                <SeasonsList seasons={seasons} title="Seasons"/>
            </div>
        </div>
    );
};

const EpisodeGrid: React.FC<EpisodeListProps> = ({ episodes, animeId, currentEpisodeId, className = '', seasons }) => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [selectedRange, setSelectedRange] = React.useState('');

    const currentEpisodeNumber = episodes.find(ep => ep.episodeId === currentEpisodeId)?.number || 1;

    const ranges = React.useMemo(() => {
        const result = [];
        for (let i = 0; i < episodes.length; i += 100) {
            const start = i + 1;
            const end = Math.min(i + 100, episodes.length);
            result.push({ label: `EPS: ${String(start).padStart(3, '0')}-${String(end).padStart(3, '0')}`, value: `${start}-${end}` });
        }
        return result;
    }, [episodes.length]);

    React.useEffect(() => {
        if (ranges.length > 0) {
            const currentRange = ranges.find(r => {
                const [start, end] = r.value.split('-').map(Number);
                return currentEpisodeNumber >= start && currentEpisodeNumber <= end;
            });
            setSelectedRange(currentRange?.value || ranges[0].value);
        }
    }, [ranges, currentEpisodeNumber]);

    const filteredEpisodes = React.useMemo(() => {
        if (!selectedRange) return [];
        const [start, end] = selectedRange.split('-').map(Number);
        return episodes
            .filter(ep => ep.number >= start && ep.number <= end)
            .filter(ep => ep.number.toString().includes(searchTerm));
    }, [episodes, selectedRange, searchTerm]);

    const getButtonClass = (ep: Episode) => {
        const baseClass = "flex items-center justify-center p-3 rounded-md transition-colors duration-200 text-sm font-semibold text-white";
        if (ep.episodeId === currentEpisodeId) {
            return `${baseClass} bg-[#f075c3]`; // Bright pink for current episode
        }
        if (currentEpisodeNumber > 0) {
            const diff = Math.abs(ep.number - currentEpisodeNumber);
            if (diff <= 5 && diff > 0) {
                return `${baseClass} bg-[#8a7b6e] hover:bg-[#9a8b7e]`; // Brownish for nearby
            }
            if ((ep.number < currentEpisodeNumber - 5 && ep.number % 10 === 1) || ep.number === 1) {
                 return `${baseClass} bg-[#697155] hover:bg-[#798165]`; // Greenish for "watched" aesthetic
            }
        }
        return `${baseClass} bg-[#2a2d36] hover:bg-[#3c404d]`; // Default
    };

    return (
        <div className={`bg-[#1a1c23] rounded-lg p-4 h-full flex flex-col ${className}`}>
            <h3 className="text-xl font-bold mb-4">List of episodes:</h3>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                <div className="relative flex items-center bg-[#101117] border border-gray-700 rounded-md px-3 flex-1 w-full">
                    <MenuIcon />
                    <select
                        value={selectedRange}
                        onChange={e => setSelectedRange(e.target.value)}
                        className="w-full bg-transparent text-white text-sm focus:outline-none appearance-none py-2 pl-2 pr-8"
                        aria-label="Episode Range"
                    >
                        {ranges.map(r => (
                            <option key={r.value} value={r.value} className="bg-[#101117] text-white">
                                {r.label}
                            </option>
                        ))}
                    </select>
                     <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                    </div>
                </div>
                <div className="relative flex-1 w-full">
                    <input
                        type="text"
                        placeholder="Number of Ep"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-[#101117] border border-gray-700 rounded-md py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#e83d84]"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon />
                    </div>
                </div>
            </div>
            <div className="flex-grow overflow-y-auto pr-1 scrollbar-hide">
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                    {filteredEpisodes.map(ep => (
                        <ReactRouterDOM.Link
                            key={ep.episodeId}
                            to={`/watch/${animeId}/${encodeURIComponent(ep.episodeId)}`}
                            className={getButtonClass(ep)}
                            aria-current={ep.episodeId === currentEpisodeId ? 'page' : undefined}
                        >
                            {ep.number}
                        </ReactRouterDOM.Link>
                    ))}
                </div>
            </div>
            <div className="pt-2 border-t border-gray-800/50 mt-4">
                <SeasonsList seasons={seasons} title="Seasons"/>
            </div>
        </div>
    );
};

const EpisodeList: React.FC<EpisodeListProps> = ({ episodes, animeId, currentEpisodeId, className, seasons }) => {
    if (episodes.length > 30) {
        return <EpisodeGrid episodes={episodes} animeId={animeId} currentEpisodeId={currentEpisodeId} className={className} seasons={seasons} />;
    }
    return <EpisodeListOriginal episodes={episodes} animeId={animeId} currentEpisodeId={currentEpisodeId} className={className} seasons={seasons} />;
};


interface AnimeInfoSidebarProps {
  animeDetails: AnimeInfoApiResponse['data'];
  className?: string;
}
const AnimeInfoSidebar: React.FC<AnimeInfoSidebarProps> = ({ animeDetails, className = '' }) => {
    const { anime: { info, moreInfo } } = animeDetails;
    const [isExpanded, setIsExpanded] = React.useState(false);

    return (
        <div className={`bg-[#1a1c23] rounded-lg p-4 h-full overflow-y-auto scrollbar-hide ${className}`}>
            <img src={info.poster} alt={info.name} className="w-full h-auto object-cover rounded-md mb-4"/>
            <h2 className="text-xl font-bold mb-2">{info.name}</h2>
            <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-gray-300">
                <span className="bg-gray-700 px-2 py-1 rounded">{info.stats.rating || 'PG-13'}</span>
                <span className="bg-green-600 px-2 py-1 rounded">HD</span>
                 {info.stats.episodes.sub > 0 && <span className="bg-gray-700 px-2 py-1 rounded">CC {info.stats.episodes.sub}</span>}
                {info.stats.episodes.dub > 0 && <span className="bg-gray-700 px-2 py-1 rounded">DUB {info.stats.episodes.dub}</span>}
                <span className="text-gray-400">•</span>
                <span>{info.stats.type}</span>
                <span className="text-gray-400">•</span>
                <span>{info.stats.duration}</span>
            </div>
            <p className={`text-sm text-gray-400 leading-relaxed mb-4 ${!isExpanded ? 'line-clamp-4' : ''}`} dangerouslySetInnerHTML={{ __html: info.description }}></p>
            
            <button 
                onClick={() => setIsExpanded(!isExpanded)} 
                className="text-sm text-gray-300 hover:text-white border border-gray-600 rounded-md px-3 py-1.5 mb-6 inline-block"
            >
                {isExpanded ? '- Less' : '+ View detail'}
            </button>

            {isExpanded && (
                <div className="mb-6 space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {moreInfo.genres.map(genre => (
                            <ReactRouterDOM.Link 
                                to={`/?genres=${encodeURIComponent(genre)}`} 
                                key={genre} 
                                className="bg-gray-800 text-gray-300 text-xs font-semibold px-3 py-1 rounded-full hover:bg-gray-700"
                            >
                                {genre}
                            </ReactRouterDOM.Link>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                        <div><strong className="text-gray-400 block">Type:</strong> {info.stats.type}</div>
                        <div><strong className="text-gray-400 block">Studios:</strong> {moreInfo.studios}</div>
                        {moreInfo.producers && moreInfo.producers.length > 0 && (
                            <div className="col-span-2"><strong className="text-gray-400 block">Producers:</strong> {moreInfo.producers.join(', ')}</div>
                        )}
                        <div><strong className="text-gray-400 block">Status:</strong> {moreInfo.status}</div>
                        <div><strong className="text-gray-400 block">Aired:</strong> {moreInfo.aired}</div>
                        <div><strong className="text-gray-400 block">Duration:</strong> {info.stats.duration}</div>
                        <div><strong className="text-gray-400 block">Rating:</strong> {info.stats.rating}</div>
                        {moreInfo.japanese && <div className="col-span-2"><strong className="text-gray-400 block">Japanese:</strong> {moreInfo.japanese}</div>}
                    </div>
                </div>
            )}
        </div>
    );
};

interface ServerControlsProps {
    servers: EpisodeServersApiResponse['data'] | null;
    activeCategory: ServerCategory;
    onCategoryChange: (category: ServerCategory) => void;
    currentEpisodeNumber: number | undefined;
    schedule: ScheduledAnime | null;
}
const ServerControls: React.FC<ServerControlsProps> = ({ servers, activeCategory, onCategoryChange, currentEpisodeNumber, schedule }) => {
    const [showScheduleBanner, setShowScheduleBanner] = React.useState(true);

    React.useEffect(() => {
        setShowScheduleBanner(true);
    }, [schedule]);

    return (
        <div className="bg-[#1a1c23] p-4 rounded-lg mt-4 flex flex-col gap-4">
            <div className="bg-[#101117] p-4 rounded-lg flex flex-col xl:flex-row flex-wrap gap-4 items-center">
                <div className="bg-[#e83d84]/20 text-[#e83d84] p-4 rounded-lg text-sm flex-shrink-0 w-full xl:w-auto">
                    <p>You are watching <span className="font-bold">Episode {currentEpisodeNumber || 1}</span></p>
                    <p>Select your preferred audio language below.</p>
                </div>
                <div className="flex-grow flex items-center justify-center gap-4">
                    <button 
                        onClick={() => onCategoryChange('sub')} 
                        disabled={!servers?.sub || servers.sub.length === 0}
                        className={`px-6 py-2 text-sm font-semibold rounded flex items-center gap-2 ${activeCategory === 'sub' ? 'bg-[#e83d84] text-white' : 'bg-[#2a2d36] hover:bg-[#3c404d]'} disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        <CcIcon/> SUB
                    </button>
                    <button 
                        onClick={() => onCategoryChange('dub')} 
                        disabled={!servers?.dub || servers.dub.length === 0}
                        className={`px-6 py-2 text-sm font-semibold rounded flex items-center gap-2 ${activeCategory === 'dub' ? 'bg-[#e83d84] text-white' : 'bg-[#2a2d36] hover:bg-[#3c404d]'} disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        <DubIcon /> DUB
                    </button>
                </div>
            </div>

            {schedule && showScheduleBanner && (
                <div className="bg-cyan-500/80 text-white p-3 rounded-lg flex justify-between items-center text-sm">
                    <div className="flex items-center">
                        <RocketIcon />
                        <span>Next episode airs today at {schedule.time} (JST).</span>
                    </div>
                    <button onClick={() => setShowScheduleBanner(false)}><CloseIcon/></button>
                </div>
            )}
        </div>
    );
};

interface BreadcrumbsProps {
  animeName: string;
}
const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ animeName }) => (
    <div className="text-sm text-gray-400 truncate">
        <ReactRouterDOM.Link to="/" className="hover:text-white">Home</ReactRouterDOM.Link>
        <span className="mx-2">&bull;</span>
        <span>TV</span>
        <span className="mx-2">&bull;</span>
        <span className="text-white truncate">Watching {animeName}</span>
    </div>
);

type MobileTab = 'episodes' | 'info';

const PlayerPage: React.FC = () => {
    const { animeId, episodeId } = ReactRouterDOM.useParams<{ animeId: string; episodeId: string }>();
    const navigate = ReactRouterDOM.useNavigate();
    
    const [servers, setServers] = React.useState<EpisodeServersApiResponse['data'] | null>(null);
    const [episodes, setEpisodes] = React.useState<Episode[]>([]);
    const [animeDetails, setAnimeDetails] = React.useState<AnimeInfoApiResponse['data'] | null>(null);
    const [activeCategory, setActiveCategory] = React.useState<ServerCategory>('sub');
    const [schedule, setSchedule] = React.useState<ScheduledAnime | null>(null);
    const [mobileTab, setMobileTab] = React.useState<MobileTab>('episodes');

    const [loading, setLoading] = React.useState({ page: true });
    const [error, setError] = React.useState<string | null>(null);
    
    const decodedEpisodeId = decodeURIComponent(episodeId || '');
    const currentEpisode = episodes.find(ep => ep.episodeId === decodedEpisodeId);
    
    const numericEpisodeId = React.useMemo(() => {
        if (!servers?.episodeId) return null;

        // Explicitly look for "?ep=12345"
        const epMatch = servers.episodeId.match(/ep=(\d+)/);
        if (epMatch) return epMatch[1];

        // Fallback: if it's just numbers, return them
        const numMatch = servers.episodeId.match(/^\d+$/);
        return numMatch ? numMatch[0] : null;
    }, [servers]);

    React.useEffect(() => {
        if (!animeId || !episodeId) {
            setError("Missing anime or episode ID.");
            setLoading({ page: false });
            return;
        }

        const fetchInitialData = async () => {
            try {
                setLoading({ page: true });
                setError(null);
                setSchedule(null);
                
                const today = new Date().toISOString().split('T')[0];
                const [serversData, episodesData, detailsData, scheduleData] = await Promise.all([
                    getEpisodeServers(decodedEpisodeId),
                    getAnimeEpisodes(animeId),
                    getAnimeDetails(animeId),
                    getSchedule(today).catch(err => {
                        console.error('Failed to fetch schedule:', err);
                        return { scheduledAnimes: [] }; // Return a default value on error
                    })
                ]);
                
                setServers(serversData);
                setEpisodes(episodesData.episodes);
                setAnimeDetails(detailsData);
                
                if (scheduleData && scheduleData.scheduledAnimes) {
                    const currentAnimeSchedule = scheduleData.scheduledAnimes.find(
                        (anime) => anime.id === animeId
                    );
                    setSchedule(currentAnimeSchedule || null);
                }
                
                const preferredCategory: ServerCategory = serversData.sub.length > 0 ? 'sub' : (serversData.dub.length > 0 ? 'dub' : 'sub');
                setActiveCategory(preferredCategory);

                if (!serversData.episodeId.match(/\d+/g)) {
                    setError("Could not find a valid episode ID for the player.");
                }

            } catch (err) {
                setError("Failed to load episode data. Please try again.");
                console.error(err);
            } finally {
                setLoading({ page: false });
            }
        };

        fetchInitialData();
    }, [animeId, episodeId, decodedEpisodeId]);

    const handleCategoryChange = (category: ServerCategory) => {
        setActiveCategory(category);
    }

    if (loading.page) return <PageSpinner />;
    if (!animeDetails || !animeId) return <ErrorDisplay message={error || "Could not load anime details."} />;

    return (
        <div className="py-6 relative">
            <div className="flex justify-between items-center mb-4 px-4 sm:px-6 lg:px-8">
                <Breadcrumbs animeName={animeDetails.anime.info.name} />
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors bg-[#2a2d36] hover:bg-[#3c404d] px-3 py-1.5 rounded-lg text-sm flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>Go Back</span>
                </button>
            </div>

            <div className="flex flex-col xl:flex-row gap-6 px-4 sm:px-6 lg:px-8">
                {/* Desktop Left Sidebar */}
                <aside className="w-[380px] flex-shrink-0 hidden xl:block h-[calc(100vh-140px)]">
                    <EpisodeList episodes={episodes} animeId={animeId} currentEpisodeId={decodedEpisodeId} seasons={animeDetails.seasons} />
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col min-w-0">
                     <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative">
                        {loading.page ? (
                            <Spinner size="w-12 h-12" />
                        ) : error ? (
                            <div className="text-red-400 p-4 text-center">{error}</div>
                        ) : numericEpisodeId ? (
                            <iframe 
                                key={`${numericEpisodeId}-${activeCategory}`}
                                src={`https://megaplay.buzz/stream/s-2/${numericEpisodeId}/${activeCategory}`}
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                allowFullScreen
                                className="absolute top-0 left-0 w-full h-full"
                            ></iframe>
                        ) : (
                            <div className="text-gray-400 p-4 text-center">
                                Could not load video player. No valid episode ID found.
                            </div>
                        )}
                    </div>
                    <ServerControls 
                        servers={servers}
                        activeCategory={activeCategory}
                        onCategoryChange={handleCategoryChange}
                        currentEpisodeNumber={currentEpisode?.number}
                        schedule={schedule}
                    />
                </main>

                {/* Desktop Right Sidebar */}
                <aside className="w-[380px] flex-shrink-0 hidden xl:block h-[calc(100vh-140px)]">
                    <AnimeInfoSidebar animeDetails={animeDetails}/>
                </aside>

                {/* Mobile/Tablet Tabs */}
                <div className="block xl:hidden w-full mt-6">
                    <div className="border-b border-gray-700">
                        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                             <button
                                onClick={() => setMobileTab('episodes')}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                                mobileTab === 'episodes' ? 'border-[#ff4e4e] text-[#ff4e4e]' : 'border-transparent text-gray-400 hover:text-white'
                                }`}
                            >
                                Episodes
                            </button>
                             <button
                                onClick={() => setMobileTab('info')}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                                mobileTab === 'info' ? 'border-[#ff4e4e] text-[#ff4e4e]' : 'border-transparent text-gray-400 hover:text-white'
                                }`}
                            >
                                Information
                            </button>
                        </nav>
                    </div>
                    <div className="mt-4 h-[70vh]">
                        {mobileTab === 'episodes' && (
                            <EpisodeList episodes={episodes} animeId={animeId} currentEpisodeId={decodedEpisodeId} seasons={animeDetails.seasons} />
                        )}
                         {mobileTab === 'info' && (
                            <AnimeInfoSidebar animeDetails={animeDetails} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlayerPage;