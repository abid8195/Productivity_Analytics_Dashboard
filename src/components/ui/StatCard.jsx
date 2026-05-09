import { memo } from 'react';
import { formatDuration } from '../../utils/helpers';

// ============================================================
// StatCard — displays a single summary metric in a card
// Used on the Dashboard page for KPIs
// ============================================================

function StatCard({ title, value, icon, trend, color = 'indigo' }) {
  const colorMap = {
    indigo: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    rose: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  };

  return (
    <div className="group rounded-xl bg-gray-900 border border-gray-800 p-5 hover:border-gray-700 transition-all duration-300 hover:shadow-lg hover:shadow-gray-900/50">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-gray-500 font-medium tracking-wide uppercase">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-100 tracking-tight">
            {typeof value === 'number' ? formatDuration(value) : value}
          </p>
          {trend != null && trend !== 0 && (
            <p className={`text-xs font-medium ${trend > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last week
            </p>
          )}
          {trend === 0 && (
            <p className="text-xs font-medium text-gray-500">— no change from last week</p>
          )}
        </div>
        {icon && (
          <div className={`p-2.5 rounded-lg border ${colorMap[color] || colorMap.indigo} transition-transform duration-300 group-hover:scale-110`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(StatCard);
