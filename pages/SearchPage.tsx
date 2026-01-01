import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import { searchAnime, getHomeData, getAnimesByGenre } from '../services/api';
import type { SearchAnime, SearchOptions } from '../types';
import FilterControls from '../components/search/FilterControls';
import AnimeCard from '../components/shared/AnimeCard';
import Pagination from '../components/shared/Pagination';
import { PageSpinner } from '../components/ui/Spinner';
import { ErrorDisplay } from '../components/ui/ErrorDisplay';

const SearchPage: React.FC = () => {
    const [searchParams, setSearchParams] = ReactRouterDOM.useSearchParams();
    const [results, setResults] = React.useState<SearchAnime[]>([]);
    const [genres, setGenres] = React.useState<string[]>([]);
    const [totalPages, setTotalPages] = React.useState(0);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    const query = React.useMemo(() => searchParams.get('q') || '', [searchParams]);
    const page = React.useMemo(() => parseInt(searchParams.get('page') || '1', 10), [searchParams]);

    const { isGenrePage, genreName } = React.useMemo(() => {
        const genresParam = searchParams.get('genres');
        if (genresParam && !genresParam.includes(',')) {
            const tempParams = new URLSearchParams(searchParams);
            tempParams.delete('genres');
            tempParams.delete('page');
            if (tempParams.toString() === '') {
                return { isGenrePage: true, genreName: genresParam };
            }
        }
        return { isGenrePage: false, genreName: null };
    }, [searchParams]);

    const initialFilters = React.useMemo(() => {
        const filters: Omit<SearchOptions, 'q' | 'page'> = {};
        for (const [key, value] of searchParams.entries()) {
            if (key !== 'q' && key !== 'page') {
                if (key === 'genres') {
                    filters.genres = value.split(',');
                } else {
                    // FIX: Using 'as any' to bypass TypeScript's inability to infer correct types for dynamic keys from URLSearchParams.
                    // The logic correctly handles 'genres' separately, so this branch only deals with string properties.
                    (filters as any)[key] = value;
                }
            }
        }
        return filters;
    }, [searchParams]);
    
    const pageTitle = React.useMemo(() => {
        if (isGenrePage && genreName) {
            return <>Browsing Genre: <span className="text-[#ff4e4e]">{genreName}</span></>;
        }
        if (query) {
            return <>Search results for: <span className="text-[#ff4e4e]">{query}</span></>;
        }
        const type = searchParams.get('type');
        if (type === 'Movie') {
            return <>Browsing: <span className="text-[#ff4e4e]">Movies</span></>;
        }
        if (type === 'TV') {
            return <>Browsing: <span className="text-[#ff4e4e]">TV Series</span></>;
        }
        const sort = searchParams.get('sort');
        if (sort === 'Score') {
            return <>Browsing: <span className="text-[#ff4e4e]">Popular Anime</span></>;
        }

        const hasFilters = Array.from(searchParams.keys()).some(k => k !== 'page');
        if (hasFilters) {
            return <span className="text-white">Filtered Results</span>;
        }

        return <span className="text-white">Browse All Anime</span>;
    }, [searchParams, query, isGenrePage, genreName]);


    React.useEffect(() => {
        const fetchGenres = async () => {
            try {
                const data = await getHomeData();
                setGenres(data.genres);
            } catch (err) {
                console.error("Failed to fetch genres:", err);
            }
        };
        fetchGenres();
    }, []);

    React.useEffect(() => {
        const fetchResults = async () => {
            setLoading(true);
            setError(null);
            
            try {
                if (isGenrePage && genreName) {
                    const data = await getAnimesByGenre(genreName, page);
                    setResults(data.animes || []);
                    setTotalPages(data.totalPages || 0);
                } else {
                    const options: SearchOptions = {};
                    searchParams.forEach((value, key) => {
                        if (key === 'genres') {
                            options.genres = value.split(',');
                        } else if (key === 'page') {
                            options.page = parseInt(value, 10);
                        }
                         else {
                            (options as any)[key] = value;
                        }
                    });

                    const data = await searchAnime(options);
                    setResults(data.animes || []);
                    setTotalPages(data.totalPages || 0);
                }
            } catch (err) {
                setError("Failed to fetch search results. Please try again later.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [searchParams, isGenrePage, genreName, page]);
    
    const handleFilter = (filters: Omit<SearchOptions, 'q' | 'page'>) => {
        const newParams = new URLSearchParams();
        if (query) newParams.set('q', query);
        
        Object.entries(filters).forEach(([key, value]) => {
            if (value) {
                 if (Array.isArray(value) && value.length > 0) {
                    newParams.set(key, value.join(','));
                } else if (typeof value === 'string') {
                    newParams.set(key, value);
                }
            }
        });

        newParams.set('page', '1');
        setSearchParams(newParams);
    };

    const handlePageChange = (newPage: number) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('page', newPage.toString());
        setSearchParams(newParams);
        window.scrollTo(0, 0);
    };

    return (
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <FilterControls genres={genres} onFilter={handleFilter} initialFilters={initialFilters} />
            
            <h1 className="text-2xl font-bold text-white mb-6">
                {pageTitle}
            </h1>

            {loading ? (
                <PageSpinner />
            ) : error ? (
                <div className="text-center py-12 text-red-400">{error}</div>
            ) : results.length > 0 ? (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
                        {results.map(anime => (
                            <AnimeCard key={anime.id} anime={anime} />
                        ))}
                    </div>
                    <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
                </>
            ) : (
                <div className="text-center py-12 text-gray-400">
                    <p className="text-lg">No results found.</p>
                    <p>Try adjusting your search or filters.</p>
                </div>
            )}
        </div>
    );
};

export default SearchPage;