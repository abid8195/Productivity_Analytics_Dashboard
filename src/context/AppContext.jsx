import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../lib/api';
import { generateId } from '../utils/helpers';
import { useAuth } from './AuthContext';

// ============================================================
// App-wide state management with API-backed CRUD
// Entries are fetched from the server and scoped to the user
// ============================================================

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch entries from the API whenever the user authenticates
  useEffect(() => {
    if (!isAuthenticated) {
      setEntries([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    api.fetchEntries()
      .then((data) => {
        setEntries(data.entries);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [isAuthenticated]);

  // ---- Entry CRUD operations ----

  /** Add a new entry and sync with the API */
  const addEntry = useCallback(async (entryData) => {
    const newEntry = { ...entryData, id: generateId() };

    // Optimistic update — add to local state immediately
    setEntries((prev) => [newEntry, ...prev]);

    try {
      const data = await api.createEntry(newEntry);
      // Replace optimistic entry with server-confirmed entry
      setEntries((prev) =>
        prev.map((e) => (e.id === newEntry.id ? data.entry : e))
      );
      return newEntry.id;
    } catch (err) {
      // Rollback on failure
      setEntries((prev) => prev.filter((e) => e.id !== newEntry.id));
      throw err;
    }
  }, []);

  /** Update an existing entry */
  const updateEntry = useCallback(async (id, updates) => {
    // Optimistic update
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );

    try {
      const data = await api.updateEntry(id, updates);
      // Replace with server-confirmed entry
      setEntries((prev) =>
        prev.map((e) => (e.id === id ? data.entry : e))
      );
    } catch {
      // Re-fetch on failure (simpler than rolling back)
      const data = await api.fetchEntries();
      setEntries(data.entries);
    }
  }, []);

  /** Delete an entry */
  const deleteEntry = useCallback(async (id) => {
    // Optimistic deletion
    setEntries((prev) => prev.filter((e) => e.id !== id));

    try {
      await api.deleteEntry(id);
    } catch {
      // Re-fetch on failure
      const data = await api.fetchEntries();
      setEntries(data.entries);
    }
  }, []);

  const value = {
    entries,
    loading,
    error,
    addEntry,
    updateEntry,
    deleteEntry,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/** Convenience hook to consume the app context */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an <AppProvider>');
  }
  return ctx;
}
