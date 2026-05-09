import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { filterEntries } from '../../utils/helpers';
import EntryItem from './EntryItem';
import FilterBar from './FilterBar';
import Modal from '../ui/Modal';
import EntryForm from './EntryForm';
import EmptyState from '../ui/EmptyState';

// ============================================================
// EntryList — renders the full entries list with filtering,
// add/edit/delete modals, and empty state
// ============================================================

export default function EntryList() {
  const { entries, loading, error, deleteEntry } = useApp();

  // Local filter state
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    dateFrom: '',
    dateTo: '',
  });

  // Modal state
  const [modal, setModal] = useState({ open: false, mode: 'add', entry: null });

  function openAdd() {
    setModal({ open: true, mode: 'add', entry: null });
  }
  function openEdit(entry) {
    setModal({ open: true, mode: 'edit', entry });
  }
  function closeModal() {
    setModal({ open: false, mode: 'add', entry: null });
  }

  // Apply filters
  const filtered = filterEntries(entries, filters);

  return (
    <div className="space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-200">
          Entries
          <span className="ml-2 text-sm font-normal text-gray-500">({filtered.length})</span>
        </h2>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Entry
        </button>
      </div>

      {/* Filters */}
      <FilterBar filters={filters} onFiltersChange={setFilters} />

      {/* Loading state */}
      {loading && (
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-500">Loading entries…</p>
          </div>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
          <p className="text-sm text-red-400 font-medium">Failed to load entries</p>
          <p className="text-xs text-red-400/70 mt-1">{error}</p>
        </div>
      )}

      {/* List or empty state */}
      {!loading && !error && (filtered.length > 0 ? (
        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
          {filtered.map((entry) => (
            <EntryItem
              key={entry.id}
              entry={entry}
              onEdit={openEdit}
              onDelete={deleteEntry}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
          title={entries.length === 0 ? 'No entries yet' : 'No matching entries'}
          description={entries.length === 0 ? 'Start tracking your productivity by adding your first entry.' : 'Try adjusting your filters to find what you\'re looking for.'}
          action={
            entries.length === 0 && (
              <button
                onClick={openAdd}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Add your first entry
              </button>
            )
          }
        />
      ))}

      {/* Add / Edit Modal */}
      <Modal
        open={modal.open}
        onClose={closeModal}
        title={modal.mode === 'edit' ? 'Edit Entry' : 'Add New Entry'}
      >
        <EntryForm entry={modal.entry} onClose={closeModal} />
      </Modal>
    </div>
  );
}
