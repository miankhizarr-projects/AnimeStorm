import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';

const UpArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
);

const Footer: React.FC = () => {
    const [isVisible, setIsVisible] = React.useState(false);

    const azList = ['All', '#', '0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    React.useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const getPathSegment = (item: string) => {
        if (item === '#') return 'hash';
        if (item === 'All') return 'all';
        return item.toLowerCase();
    };

    return (
        <>
            <footer className="bg-[#1a1c23] border-t border-gray-800 mt-12 text-gray-400">
                <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    {/* A-Z List Section */}
                    <div className="flex flex-col sm:flex-row items-start mb-8">
                         <h2 className="text-lg font-bold text-white mr-4 whitespace-nowrap mb-4 sm:mb-0">A-Z LIST</h2>
                         <div className="border-none sm:border-l sm:border-gray-600 sm:pl-4 w-full">
                            <p className="text-sm mb-4">Searching anime order by alphabet name A to Z.</p>
                            <div className="flex flex-wrap gap-2">
                                {azList.map(item => (
                                    <ReactRouterDOM.Link 
                                        key={item} 
                                        to={`/az-list/${getPathSegment(item)}`}
                                        className="bg-[#2a2d36] hover:bg-[#ff4e4e] text-gray-300 hover:text-white font-semibold py-1 px-3 rounded-md transition-colors text-sm"
                                    >
                                        {item}
                                    </ReactRouterDOM.Link>
                                ))}
                            </div>
                         </div>
                    </div>

                    {/* Links and Copyright */}
                    <div className="border-t border-gray-800 pt-8">
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm mb-4">
                            <ReactRouterDOM.Link to="/terms" className="hover:text-white">Terms of service</ReactRouterDOM.Link>
                            <ReactRouterDOM.Link to="/dmca" className="hover:text-white">DMCA</ReactRouterDOM.Link>
                            <ReactRouterDOM.Link to="/contact" className="hover:text-white">Contact</ReactRouterDOM.Link>
                            <ReactRouterDOM.Link to="/app" className="hover:text-white">AnimeStorm App</ReactRouterDOM.Link>
                        </div>
                        <p className="text-xs mb-2">AnimeStorm does not store any files on our server, we only linked to the media which is hosted on 3rd party services.</p>
                        <p className="text-xs">&copy; AnimeStorm.to. All rights reserved.</p>
                    </div>
                </div>
            </footer>
            {isVisible && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 bg-gray-300 hover:bg-white text-black p-3 rounded-full shadow-lg transition-opacity duration-300 z-50"
                    aria-label="Go to top"
                >
                    <UpArrowIcon />
                </button>
            )}
        </>
    );
};

export default Footer;