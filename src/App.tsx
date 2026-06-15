import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';

// Home is eagerly imported because it is the most likely first paint.
import Home from './pages/Home';

// Other routes are split into their own chunks for faster initial load.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CapabilitiesPage = lazy(() => import('./pages/CapabilitiesPage'));
const CapabilityDetail = lazy(() => import('./pages/CapabilityDetail'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const GlobalOperationsPage = lazy(() => import('./pages/GlobalOperationsPage'));
const InvestorsPage = lazy(() => import('./pages/InvestorsPage'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const RouteLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center pt-20">
    <div className="w-10 h-10 rounded-full border-2 border-slate-200 border-t-primary animate-spin" />
  </div>
);

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary/20 selection:text-primary relative">
        <ScrollToTop />
        <Navbar />
        <ErrorBoundary>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/capabilities" element={<CapabilitiesPage />} />
              <Route path="/capabilities/:slug" element={<CapabilityDetail />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/global-operations" element={<GlobalOperationsPage />} />
              <Route path="/investors" element={<InvestorsPage />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
