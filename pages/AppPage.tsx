import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const AppPage: React.FC = () => {
  return (
    <div className="bg-[#181a20] text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-sm mb-8">
          <ReactRouterDOM.Link to="/" className="hover:text-white">Home</ReactRouterDOM.Link>
          <span className="mx-2 text-gray-500">•</span>
          <span className="text-white">App Download</span>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Left Column: Text Content */}
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              Best Anime Android App
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8">
              Watch and Download Anime on your Android device for Free
            </p>
            <ul className="space-y-4 mb-10 text-lg text-gray-300 list-inside md:list-none text-left inline-block">
              <li className="flex items-center"><span className="text-[#ff4e4e] text-2xl mr-3">•</span>Both DUB/SUB supported.</li>
              <li className="flex items-center"><span className="text-[#ff4e4e] text-2xl mr-3">•</span>Absolutely Ads-Free.</li>
              <li className="flex items-center"><span className="text-[#ff4e4e] text-2xl mr-3">•</span>Smooth Streaming with no Buffering.</li>
              <li className="flex items-center"><span className="text-[#ff4e4e] text-2xl mr-3">•</span>Chromecast Support.</li>
              <li className="flex items-center"><span className="text-[#ff4e4e] text-2xl mr-3">•</span>FREE with no account required.</li>
            </ul>
            <div>
              <a 
                href="#" // Placeholder for download link
                className="inline-flex items-center justify-center bg-[#ff4e4e] hover:bg-[#e63a3a] text-white font-bold py-3 px-8 rounded-lg transition duration-300 text-lg"
              >
                <DownloadIcon />
                Download for Android
              </a>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="md:w-1/2 mt-8 md:mt-0">
            <img 
              src="https://i.ibb.co/chNzbJZ3/app-mockup.webp" 
              alt="AnimeStorm App Mockup" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppPage;
