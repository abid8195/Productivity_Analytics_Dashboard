import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/ui/StatCard';
import { getTotalMinutes, getCategoryBreakdown, getDailyBreakdown, formatDuration } from '../utils/helpers';
import { CATEGORIES } from '../utils/constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CHART_COLORS } from '../utils/constants';

// ============================================================
// Dashboard — home page with summary stats and mini charts
// ============================================================

/** Mini tooltip for inline charts */
function MiniTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 shadow-xl text-xs">
      <p className="text-gray-300">{payload[0].name}</p>
      <p className="text-indigo-400 font-semibold">{payload[0].value}m</p>
    </div>
  );
}

export default function Dashboard() {
  const { entries, loading, error } = useApp();

  // Show loading spinner while entries are being fetched
  if (loading) {
    return (
      <div className="space-y-6">
        <p className="text-sm text-gray-500">Track your productivity across categories and visualise your progress.</p>
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-500">Loading your data…</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error banner if API call failed
  if (error) {
    return (
      <div className="space-y-6">
        <p className="text-sm text-gray-500">Track your productivity across categories and visualise your progress.</p>
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
          <p className="text-sm text-red-400 font-medium">Failed to load data</p>
          <p className="text-xs text-red-400/70 mt-1">{error}</p>
        </div>
      </div>
    );
  }

  // --- Computed stats ---
  const stats = useMemo(() => {
    const totalMinutes = getTotalMinutes(entries);
    const totalEntries = entries.length;
    const categoryCount = new Set(entries.map((e) => e.category)).size;
    const avgDuration = totalEntries > 0 ? Math.round(totalMinutes / totalEntries) : 0;

    return { totalMinutes, totalEntries, categoryCount, avgDuration };
  }, [entries]);

  const dailyData = useMemo(() => getDailyBreakdown(entries).slice(-7), [entries]);
  const categoryData = useMemo(() => getCategoryBreakdown(entries), [entries]);

  return (
    <div className="space-y-6">
      {/* Page subtitle */}
      <p className="text-sm text-gray-500">
        Track your productivity across categories and visualise your progress.
      </p>

      {/* Stat cards grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tracked"
          value={stats.totalMinutes}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          color="indigo"
        />
        <StatCard
          title="Total Entries"
          value={stats.totalEntries}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
          color="emerald"
        />
        <StatCard
          title="Categories"
          value={stats.categoryCount}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          }
          color="amber"
        />
        <StatCard
          title="Avg Duration"
          value={stats.avgDuration}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
          color="rose"
        />
      </div>

      {/* Mini charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Mini daily trend */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-base font-semibold text-gray-200">Recent Trend</h3>
              <p className="text-xs text-gray-500 mt-0.5">Last 7 days</p>
            </div>
            <button
              onClick={() => window.location.hash = '#analytics'}
              className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View analytics →
            </button>
          </div>
          {dailyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={dailyData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<MiniTooltip />} />
                <Line
                  type="monotone"
                  dataKey="totalMinutes"
                  stroke="#818cf8"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#818cf8', strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-500 text-sm">
              No data yet
            </div>
          )}
        </div>

        {/* Mini category breakdown */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-base font-semibold text-gray-200">Category Split</h3>
              <p className="text-xs text-gray-500 mt-0.5">Time by category</p>
            </div>
            <button
              onClick={() => window.location.hash = '#analytics'}
              className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View analytics →
            </button>
          </div>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="totalMinutes"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<MiniTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-500 text-sm">
              No data yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
