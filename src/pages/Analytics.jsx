import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import PieChartCard from '../components/charts/PieChartCard';
import BarChartCard from '../components/charts/BarChartCard';
import LineChartCard from '../components/charts/LineChartCard';
import EmptyState from '../components/ui/EmptyState';
import { getTotalMinutes, formatDuration, getCategoryBreakdown } from '../utils/helpers';

// ============================================================
// Analytics — page with full-size interactive charts
// ============================================================

export default function Analytics() {
  const { entries, loading, error } = useApp();

  const totalTime = useMemo(() => {
    const mins = getTotalMinutes(entries);
    return formatDuration(mins);
  }, [entries]);

  const topCategory = useMemo(() => {
    const breakdown = getCategoryBreakdown(entries);
    if (!breakdown.length) return null;
    return breakdown.reduce((a, b) => (a.totalMinutes > b.totalMinutes ? a : b));
  }, [entries]);

  return (
    <div className="space-y-6">
      {/* Page subtitle */}
      <p className="text-sm text-gray-500">
        Visualise your productivity data with interactive charts. Hover over elements for details.
      </p>

      {/* Loading state */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-500">Loading analytics…</p>
          </div>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
          <p className="text-sm text-red-400 font-medium">Failed to load analytics</p>
          <p className="text-xs text-red-400/70 mt-1">{error}</p>
        </div>
      )}

      {!loading && !error && entries.length === 0 ? (
        <EmptyState
          icon={
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
          title="No data to visualise"
          description="Add entries on the Entries page to see your analytics charts here."
        />
      ) : (
        <>
          {/* Summary row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Total Tracked</p>
              <p className="text-xl font-bold text-gray-100 mt-1">{totalTime}</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Top Category</p>
              <p className="text-xl font-bold text-gray-100 mt-1" style={{ color: topCategory?.color }}>
                {topCategory ? topCategory.label : '—'}
              </p>
            </div>
          </div>

          {/* Charts grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <PieChartCard entries={entries} />
            <BarChartCard entries={entries} />
          </div>
          <div>
            <LineChartCard entries={entries} />
          </div>
        </>
      )}
    </div>
  );
}
