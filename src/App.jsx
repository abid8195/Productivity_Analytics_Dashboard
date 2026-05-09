import { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Entries from './pages/Entries';
import Analytics from './pages/Analytics';
import Login from './pages/Login';

// ============================================================
// App — root component with auth gating and hash-based routing
// Unauthenticated users see the Login page
// Authenticated users see the dashboard with sidebar navigation
// ============================================================

/** Map page IDs to their components */
const PAGES = {
  dashboard: Dashboard,
  entries: Entries,
  analytics: Analytics,
};

function AppContent() {
  const { isAuthenticated, loading: authLoading } = useAuth();

  // Read current page from hash (or default to 'dashboard')
  const [activePage, setActivePage] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return PAGES[hash] ? hash : 'dashboard';
  });

  // Sync hash changes (e.g., back button)
  useEffect(() => {
    function onHashChange() {
      const hash = window.location.hash.replace('#', '');
      if (PAGES[hash]) setActivePage(hash);
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Navigate to a page
  const navigate = useCallback((page) => {
    window.location.hash = page;
    setActivePage(page);
  }, []);

  const PageComponent = PAGES[activePage] || Dashboard;

  // Show loading spinner while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  // Unauthenticated — show login page
  if (!isAuthenticated) {
    return <Login />;
  }

  // Authenticated — show the full app
  return (
    <AppProvider>
      <Layout activePage={activePage} onNavigate={navigate}>
        <PageComponent />
      </Layout>
    </AppProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
