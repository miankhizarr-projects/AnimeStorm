import * as React from 'react';
// FIX: Use namespace import for react-router-dom to resolve module export errors.
import * as ReactRouterDOM from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/shared/ScrollToTop';

const HomePage = React.lazy(() => import('./pages/HomePage'));
const DetailsPage = React.lazy(() => import('./pages/DetailsPage'));
const PlayerPage = React.lazy(() => import('./pages/PlayerPage'));
const SearchPage = React.lazy(() => import('./pages/SearchPage'));
const AzListPage = React.lazy(() => import('./pages/AzListPage'));
const CategoryPage = React.lazy(() => import('./pages/CategoryPage'));
const TermsPage = React.lazy(() => import('./pages/TermsPage'));
const DmcaPage = React.lazy(() => import('./pages/DmcaPage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const AppPage = React.lazy(() => import('./pages/AppPage'));

const App: React.FC = () => {
  return (
    <ReactRouterDOM.HashRouter>
      <ScrollToTop />
      <ReactRouterDOM.Routes>
        <ReactRouterDOM.Route path="/" element={<Layout />}>
          <ReactRouterDOM.Route index element={<HomePage />} />
          <ReactRouterDOM.Route path="anime/:animeId" element={<DetailsPage />} />
          <ReactRouterDOM.Route path="watch/:animeId/:episodeId" element={<PlayerPage />} />
          <ReactRouterDOM.Route path="search" element={<SearchPage />} />
          <ReactRouterDOM.Route path="az-list/:letter" element={<AzListPage />} />
          <ReactRouterDOM.Route path="category/:category" element={<CategoryPage />} />
          <ReactRouterDOM.Route path="terms" element={<TermsPage />} />
          <ReactRouterDOM.Route path="dmca" element={<DmcaPage />} />
          <ReactRouterDOM.Route path="contact" element={<ContactPage />} />
          <ReactRouterDOM.Route path="app" element={<AppPage />} />
        </ReactRouterDOM.Route>
      </ReactRouterDOM.Routes>
    </ReactRouterDOM.HashRouter>
  );
};

export default App;