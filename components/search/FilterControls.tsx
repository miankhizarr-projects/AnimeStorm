import * as React from 'react';
import type { SearchOptions } from '../../types';
import * as D from '../../constants/filters';

interface FilterControlsProps {
    genres: string[];
    onFilter: (filters: Omit<SearchOptions, 'q' | 'page'>) => void;
    initialFilters: Omit<SearchOptions, 'q' | 'page'>;
}

const GenreButton: React.FC<{ genre: string; isSelected: boolean; onClick: () => void; }> = ({ genre, isSelected, onClick }) => (
    <button
        onClick={onClick}
        className={`px-3 py-1 text-sm rounded-full border transition-colors ${
            isSelected
                ? 'bg-[#ff4e4e] text-white border-[#ff4e4e]'
                : 'bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700'
        }`}
    >
        {genre}
    </button>
);

const FilterIcon = () => <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM3 16a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"></path></svg>;
const ChevronDownIcon = ({ isOpen }: { isOpen: boolean }) => <svg className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>;

const FilterControls: React.FC<FilterControlsProps> = ({ genres, onFilter, initialFilters }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [type, setType] = React.useState(initialFilters.type || 'All');
    const [status, setStatus] = React.useState(initialFilters.status || 'All');
    const [rated, setRated] = React.useState(initialFilters.rated || 'All');
    const [score, setScore] = React.useState(initialFilters.score || 'All');
    const [season, setSeason] = React.useState(initialFilters.season || 'All');
    const [language, setLanguage] = React.useState(initialFilters.language || 'All');
    const [sort, setSort] = React.useState(initialFilters.sort || 'Default');
    const [selectedGenres, setSelectedGenres] = React.useState<string[]>(initialFilters.genres || []);

    const handleGenreToggle = (genre: string) => {
        setSelectedGenres(prev =>
            prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
        );
    };

    const handleFilterSubmit = () => {
        const filters: Omit<SearchOptions, 'q' | 'page'> = {
            type: type === 'All' ? undefined : type,
            status: status === 'All' ? undefined : status,
            rated: rated === 'All' ? undefined : rated,
            score: score === 'All' ? undefined : score,
            season: season === 'All' ? undefined : season,
            language: language === 'All' ? undefined : language.toLowerCase(),
            sort: sort === 'Default' ? undefined : sort,
            genres: selectedGenres,
        };
        onFilter(filters);
        setIsOpen(false);
    };

    return (
        <div className="bg-[#1a1c23] border border-gray-800 p-4 rounded-lg mb-8">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-lg font-bold text-white">
                <div className="flex items-center">
                    <FilterIcon />
                    <span>Filters</span>
                </div>
                <ChevronDownIcon isOpen={isOpen} />
            </button>
            {isOpen && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-4 text-sm text-gray-200">
                        <div><label className="block mb-1 text-xs">Type</label><select value={type} onChange={e => setType(e.target.value)} className="w-full bg-[#2a2d36] border border-gray-700 rounded p-2"><option>All</option>{D.FILTER_TYPES.slice(1).map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block mb-1 text-xs">Status</label><select value={status} onChange={e => setStatus(e.target.value)} className="w-full bg-[#2a2d36] border border-gray-700 rounded p-2"><option>All</option>{D.FILTER_STATUSES.slice(1).map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block mb-1 text-xs">Rated</label><select value={rated} onChange={e => setRated(e.target.value)} className="w-full bg-[#2a2d36] border border-gray-700 rounded p-2"><option>All</option>{D.FILTER_RATINGS.slice(1).map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block mb-1 text-xs">Score</label><select value={score} onChange={e => setScore(e.target.value)} className="w-full bg-[#2a2d36] border border-gray-700 rounded p-2"><option>All</option>{D.FILTER_SCORES.slice(1).map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block mb-1 text-xs">Season</label><select value={season} onChange={e => setSeason(e.target.value)} className="w-full bg-[#2a2d36] border border-gray-700 rounded p-2"><option>All</option>{D.FILTER_SEASONS.slice(1).map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block mb-1 text-xs">Language</label><select value={language} onChange={e => setLanguage(e.target.value)} className="w-full bg-[#2a2d36] border border-gray-700 rounded p-2"><option>All</option>{D.FILTER_LANGUAGES.slice(1).map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block mb-1 text-xs">Sort</label><select value={sort} onChange={e => setSort(e.target.value)} className="w-full bg-[#2a2d36] border border-gray-700 rounded p-2"><option>Default</option>{D.FILTER_SORTS.slice(1).map(o => <option key={o}>{o}</option>)}</select></div>
                    </div>

                    <div className="mb-4">
                        <h3 className="text-md font-semibold mb-2 text-white">Genre</h3>
                        <div className="flex flex-wrap gap-2 p-2 bg-[#2a2d36] rounded max-h-40 overflow-y-auto">
                            {genres.map(genre => (
                                <GenreButton key={genre} genre={genre} isSelected={selectedGenres.includes(genre)} onClick={() => handleGenreToggle(genre)} />
                            ))}
                        </div>
                    </div>
                    
                    <button onClick={handleFilterSubmit} className="w-full sm:w-auto bg-[#ff4e4e] hover:bg-[#e63a3a] text-white font-bold py-2 px-8 rounded-full transition-colors">
                        Apply Filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default FilterControls;