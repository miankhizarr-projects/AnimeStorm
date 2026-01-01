import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { PageSpinner } from '../ui/Spinner';

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#181a20] text-white flex flex-col">
      <Header />
      <main className="flex-grow pt-[70px]">
        <React.Suspense fallback={<PageSpinner />}>
          <ReactRouterDOM.Outlet />
        </React.Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;