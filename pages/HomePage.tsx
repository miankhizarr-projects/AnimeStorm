import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import { getHomeData } from '../services/api';
import type { HomeApiResponse } from '../types';
import HeroSlider from '../components/shared/HeroSlider';
import AnimeList from '../components/shared/AnimeList';
import { PageSpinner } from '../components/ui/Spinner';
import { ErrorDisplay } from '../components/ui/ErrorDisplay';
import GenreList from '../components/shared/GenreList';
import SearchPage from './SearchPage';

const HomePageContent: React.FC = () => {
    const [homeData, setHomeData] = React.useState<HomeApiResponse['data'] | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        const fetchHomeData = async () => {
            try {
                setLoading(true);
                const data = await getHomeData();
                setHomeData(data);
            } catch (err) {
                setError('Failed to load home page data. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchHomeData();
    }, []);

    if (loading) return <PageSpinner />;
    if (error) return <ErrorDisplay message={error} />;
    if (!homeData) return null;

    return (
        <div>
            <HeroSlider animes={homeData.spotlightAnimes} />
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                    <AnimeList title="Top Airing" animes={homeData.topAiringAnimes} />
                    <AnimeList title="Most Popular" animes={homeData.mostPopularAnimes} />
                    <AnimeList title="Most Favorite" animes={homeData.mostFavoriteAnimes} />
                    <AnimeList title="Latest Completed" animes={homeData.latestCompletedAnimes} />
                </div>

                <div className="mt-12">
                    <GenreList genres={homeData.genres} />
                </div>
            </div>
        </div>
    );
};

const HomePage: React.FC = () => {
    const [searchParams] = ReactRouterDOM.useSearchParams();
    const hasSearchParams = Array.from(searchParams.keys()).length > 0;

    if (hasSearchParams) {
        return <SearchPage />;
    }
    
    return <HomePageContent />;
};


export default HomePage;