import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import { useDebounce } from '../../hooks/useDebounce';
import { searchAnime } from '../../services/api';
import type { SearchAnime } from '../../types';
import { Spinner } from '../ui/Spinner';

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children }) => (
    <ReactRouterDOM.Link to={to} className="text-gray-300 hover:text-[#ff4e4e] transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium">
        {children}
    </ReactRouterDOM.Link>
);

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [searchResults, setSearchResults] = React.useState<SearchAnime[]>([]);
    const [isSearching, setIsSearching] = React.useState(false);
    const [isSearchFocused, setIsSearchFocused] = React.useState(false);
    const debouncedSearchQuery = useDebounce(searchQuery, 500);
    const searchRef = React.useRef<HTMLDivElement>(null);
    // FIX: Use namespace import for react-router-dom to resolve module export errors.
    const navigate = ReactRouterDOM.useNavigate();

    React.useEffect(() => {
        if (debouncedSearchQuery.length > 2) {
            setIsSearching(true);
            searchAnime({ q: debouncedSearchQuery })
                .then(response => {
                    setSearchResults(response.animes.slice(0, 7));
                })
                .catch(console.error)
                .finally(() => setIsSearching(false));
        } else {
            setSearchResults([]);
        }
    }, [debouncedSearchQuery]);
    
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsSearchFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleResultClick = (animeId: string) => {
        setSearchQuery('');
        setSearchResults([]);
        setIsSearchFocused(false);
        setIsMenuOpen(false);
        navigate(`/anime/${animeId}`);
    };
    
    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
            setSearchResults([]);
            setIsSearchFocused(false);
            setIsMenuOpen(false);
        }
    }

    return (
        <header className="bg-[#1a1c23]/80 backdrop-blur-md border-b border-gray-800 fixed top-0 left-0 right-0 z-50 h-[70px]">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-[70px]">
                    <div className="flex items-center">
                        <ReactRouterDOM.Link to="/" className="text-2xl font-bold text-white">
                            Anime<span className="text-[#ff4e4e]">Storm</span>
                        </ReactRouterDOM.Link>
                        <nav className="hidden md:flex items-center space-x-4 ml-10">
                            <NavLink to="/">Home</NavLink>
                            <NavLink to="/category/movie">Movies</NavLink>
                            <NavLink to="/category/tv">TV Series</NavLink>
                            <NavLink to="/category/most-popular">Popular</NavLink>
                            <NavLink to="/category/subbed-anime">Subbed</NavLink>
                            <NavLink to="/category/dubbed-anime">Dubbed</NavLink>
                        </nav>
                    </div>

                    <div className="flex items-center">
                         <div ref={searchRef} className="hidden md:block relative w-64 lg:w-80">
                            <form onSubmit={handleSearchSubmit}>
                                <input
                                    type="text"
                                    placeholder="Search anime..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setIsSearchFocused(true)}
                                    className="w-full bg-[#2a2d36] text-white placeholder-gray-400 border border-gray-700 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-[#ff4e4e]"
                                />
                            </form>
                            {isSearchFocused && (searchQuery.length > 0) && (
                                <div className="absolute mt-2 w-full bg-[#1a1c23] border border-gray-800 rounded-lg shadow-lg overflow-hidden">
                                    {isSearching ? (
                                        <div className="flex justify-center items-center h-20"><Spinner /></div>
                                    ) : searchResults.length > 0 ? (
                                        <ul>
                                            {searchResults.map(anime => (
                                                <li key={anime.id} onClick={() => handleResultClick(anime.id)} className="cursor-pointer hover:bg-[#2a2d36] p-3 flex items-center gap-3">
                                                    <img src={anime.poster} alt={anime.name} className="w-10 h-14 object-cover rounded" />
                                                    <span className="font-medium text-sm">{anime.name}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : debouncedSearchQuery.length > 2 && (
                                        <div className="p-3 text-center text-sm text-gray-400">No results found.</div>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white focus:outline-none">
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    {isMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {isMenuOpen && (
                <div className="md:hidden bg-[#1a1c23]">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <ReactRouterDOM.Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-gray-300 hover:text-[#ff4e4e] transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium">Home</ReactRouterDOM.Link>
                        <ReactRouterDOM.Link to="/category/movie" onClick={() => setIsMenuOpen(false)} className="block text-gray-300 hover:text-[#ff4e4e] transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium">Movies</ReactRouterDOM.Link>
                        <ReactRouterDOM.Link to="/category/tv" onClick={() => setIsMenuOpen(false)} className="block text-gray-300 hover:text-[#ff4e4e] transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium">TV Series</ReactRouterDOM.Link>
                        <ReactRouterDOM.Link to="/category/most-popular" onClick={() => setIsMenuOpen(false)} className="block text-gray-300 hover:text-[#ff4e4e] transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium">Popular</ReactRouterDOM.Link>
                        <ReactRouterDOM.Link to="/category/subbed-anime" onClick={() => setIsMenuOpen(false)} className="block text-gray-300 hover:text-[#ff4e4e] transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium">Subbed</ReactRouterDOM.Link>
                        <ReactRouterDOM.Link to="/category/dubbed-anime" onClick={() => setIsMenuOpen(false)} className="block text-gray-300 hover:text-[#ff4e4e] transition-colors duration-200 px-3 py-2 rounded-md text-base font-medium">Dubbed</ReactRouterDOM.Link>
                    </div>
                     <div ref={searchRef} className="p-4">
                        <form onSubmit={handleSearchSubmit}>
                            <input
                                type="text"
                                placeholder="Search anime..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => setIsSearchFocused(true)}
                                className="w-full bg-[#2a2d36] text-white placeholder-gray-400 border border-gray-700 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-[#ff4e4e]"
                            />
                        </form>
                        {isSearchFocused && (searchQuery.length > 0) && (
                             <div className="mt-2 w-full bg-[#1a1c23] border border-gray-800 rounded-lg shadow-lg overflow-y-auto max-h-60">
                                {isSearching ? (
                                    <div className="flex justify-center items-center h-20"><Spinner /></div>
                                ) : searchResults.length > 0 ? (
                                    <ul>
                                        {searchResults.map(anime => (
                                            <li key={anime.id} onClick={() => handleResultClick(anime.id)} className="cursor-pointer hover:bg-[#2a2d36] p-3 flex items-center gap-3">
                                                <img src={anime.poster} alt={anime.name} className="w-10 h-14 object-cover rounded" />
                                                <span className="font-medium text-sm">{anime.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : debouncedSearchQuery.length > 2 && (
                                    <div className="p-3 text-center text-sm text-gray-400">No results found.</div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;