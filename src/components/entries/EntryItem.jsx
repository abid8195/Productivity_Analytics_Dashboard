import { useState, useEffect, useRef } from 'react';
import { CATEGORIES } from '../../utils/constants';
import { formatDuration } from '../../utils/helpers';

// ============================================================
// EntryItem — renders a single entry row with edit/delete actions
// ============================================================

export default function EntryItem({ entry, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const timerRef = useRef(null);
  const category = CATEGORIES.find((c) => c.value === entry.category) || CATEGORIES[5];

  // Cleanup timer on unmount to prevent state updates on unmounted component
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleDelete() {
    if (confirming) {
      onDelete(entry.id);
      setConfirming(false);
    } else {
      setConfirming(true);
      // Auto-reset confirm state after 3 seconds
      timerRef.current = setTimeout(() => setConfirming(false), 3000);
    }
  }

  return (
    <div className="group flex items-center gap-4 px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg hover:border-gray-700 transition-all duration-200 hover:bg-gray-900">
      {/* Category color dot */}
      <div
        className="w-3 h-3 rounded-full shrink-0"
        style={{ backgroundColor: category.color }}
        title={category.label}
      />

      {/* Title & notes */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-200 truncate">{entry.title}</p>
        {entry.notes && (
          <p className="text-xs text-gray-500 truncate mt-0.5">{entry.notes}</p>
        )}
      </div>

      {/* Date */}
      <span className="text-xs text-gray-500 hidden sm:block w-24 text-right">
        {entry.date}
      </span>

      {/* Duration */}
      <span className="text-sm font-mono text-gray-400 w-16 text-right">
        {formatDuration(entry.duration)}
      </span>

      {/* Category badge */}
      <span
        className="text-xs px-2 py-0.5 rounded-full hidden md:inline-block"
        style={{ backgroundColor: category.bgColor, color: category.color }}
      >
        {category.label}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(entry)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-400 hover:bg-gray-800 transition-colors"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={handleDelete}
          className={`p-1.5 rounded-lg transition-colors ${
            confirming
              ? 'text-red-400 bg-red-500/10 hover:bg-red-500/20'
              : 'text-gray-400 hover:text-red-400 hover:bg-gray-800'
          }`}
          title={confirming ? 'Click again to confirm' : 'Delete'}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
