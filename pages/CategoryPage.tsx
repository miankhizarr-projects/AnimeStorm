import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import { getAnimesByCategory } from '../services/api';
import type { SearchAnime } from '../types';
import AnimeCard from '../components/shared/AnimeCard';
import Pagination from '../components/shared/Pagination';
import { PageSpinner } from '../components/ui/Spinner';
import { ErrorDisplay } from '../components/ui/ErrorDisplay';

const CategoryPage: React.FC = () => {
    const { category } = ReactRouterDOM.useParams<{ category: string }>();
    const [searchParams, setSearchParams] = ReactRouterDOM.useSearchParams();
    
    const [results, setResults] = React.useState<SearchAnime[]>([]);
    const [totalPages, setTotalPages] = React.useState(0);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    
    const page = React.useMemo(() => parseInt(searchParams.get('page') || '1', 10), [searchParams]);

    const pageTitle = React.useMemo(() => {
        if (!category) return 'Browse';
        // Capitalize each word and replace dashes with spaces for a nice title
        let title = category
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
            
        if (title === "Tv") title = "TV Series";

        return title;
    }, [category]);


    React.useEffect(() => {
        if (!category) return;

        const fetchResults = async () => {
            setLoading(true);
            setError(null);
            
            try {
                const data = await getAnimesByCategory(category, page);
                setResults(data.animes || []);
                setTotalPages(data.totalPages || 0);
            } catch (err) {
                setError("Failed to fetch anime list. Please try again later.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        window.scrollTo(0, 0);
        fetchResults();
    }, [category, page]);
    
    const handlePageChange = (newPage: number) => {
        setSearchParams({ page: newPage.toString() });
    };

    return (
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-white mb-6">
                Browsing: <span className="text-[#ff4e4e]">{pageTitle}</span>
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
                    <p className="text-lg">No results found for this category.</p>
                </div>
            )}
        </div>
    );
};

export default CategoryPage;