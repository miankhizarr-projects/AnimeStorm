import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import { getAzList } from '../services/api';
import type { SearchAnime } from '../types';
import AnimeCard from '../components/shared/AnimeCard';
import Pagination from '../components/shared/Pagination';
import { PageSpinner } from '../components/ui/Spinner';
import { ErrorDisplay } from '../components/ui/ErrorDisplay';

const AzListPage: React.FC = () => {
    const { letter: letterParam } = ReactRouterDOM.useParams<{ letter: string }>();
    const [searchParams, setSearchParams] = ReactRouterDOM.useSearchParams();
    const navigate = ReactRouterDOM.useNavigate();

    const [results, setResults] = React.useState<SearchAnime[]>([]);
    const [totalPages, setTotalPages] = React.useState(0);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    
    const page = React.useMemo(() => parseInt(searchParams.get('page') || '1', 10), [searchParams]);

    React.useEffect(() => {
        if (!letterParam) {
            navigate('/');
            return;
        }

        const fetchResults = async () => {
            setLoading(true);
            setError(null);
            
            try {
                let sortOption = letterParam;
                if (sortOption === 'hash') {
                    sortOption = '#';
                }
                
                const data = await getAzList(sortOption, page);
                setResults(data.animes || []);
                setTotalPages(data.totalPages || 0);

            } catch (err) {
                setError("Failed to fetch A-Z list results. Please try again later.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [letterParam, page, navigate]);
    
    const handlePageChange = (newPage: number) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('page', newPage.toString());
        setSearchParams(newParams);
        window.scrollTo(0, 0);
    };

    const displayLetter = letterParam === 'hash' ? '#' : (letterParam === 'all' ? 'All' : letterParam?.toUpperCase());

    return (
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-white mb-6">
                A-Z List: <span className="text-[#ff4e4e]">{displayLetter}</span>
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
                    <p className="text-lg">No results found for this letter.</p>
                </div>
            )}
        </div>
    );
};

export default AzListPage;