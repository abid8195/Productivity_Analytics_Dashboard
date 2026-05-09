import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ChartContainer from './ChartContainer';
import { getDailyBreakdown } from '../../utils/helpers';

// ============================================================
// LineChartCard — line chart showing daily productivity trend
// ============================================================

/** Custom tooltip */
function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  const hrs = Math.floor(d.totalMinutes / 60);
  const mins = d.totalMinutes % 60;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-gray-500">{d.date}</p>
      <p className="text-sm font-semibold text-indigo-400">
        {hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`}
      </p>
    </div>
  );
}

export default function LineChartCard({ entries }) {
  const data = useMemo(() => getDailyBreakdown(entries), [entries]);

  if (!data.length) {
    return (
      <ChartContainer title="Daily Trend" subtitle="Minutes tracked over time">
        <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
          No data to display
        </div>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer title="Daily Trend" subtitle="Minutes tracked over time">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis
            dataKey="date"
            tick={{ fill: '#9ca3af', fontSize: 11 }}
            axisLine={{ stroke: '#374151' }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            axisLine={{ stroke: '#374151' }}
            tickLine={false}
            unit="m"
          />
          <Tooltip content={<CustomTooltip />} />
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Line
            type="monotone"
            dataKey="totalMinutes"
            stroke="#818cf8"
            strokeWidth={2.5}
            dot={{ r: 3, fill: '#818cf8', strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#818cf8', strokeWidth: 0 }}
            animationBegin={0}
            animationDuration={1000}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
