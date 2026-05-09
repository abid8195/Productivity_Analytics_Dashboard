import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import ChartContainer from './ChartContainer';
import { getCategoryBreakdown } from '../../utils/helpers';
import { CHART_COLORS } from '../../utils/constants';

// ============================================================
// BarChartCard — bar chart comparing hours across categories
// ============================================================

/** Custom tooltip showing hours */
function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  const hrs = (d.totalMinutes / 60).toFixed(1);
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 shadow-xl">
      <p className="text-sm text-gray-300">{d.label}</p>
      <p className="text-sm font-semibold" style={{ color: d.color }}>
        {hrs}h ({d.totalMinutes} min)
      </p>
    </div>
  );
}

export default function BarChartCard({ entries }) {
  const rawData = useMemo(() => getCategoryBreakdown(entries), [entries]);

  // Convert minutes to hours for display
  const data = useMemo(
    () => rawData.map((d) => ({ ...d, hours: +(d.totalMinutes / 60).toFixed(1) })),
    [rawData]
  );

  if (!data.length) {
    return (
      <ChartContainer title="Category Comparison" subtitle="Hours tracked by category">
        <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
          No data to display
        </div>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer title="Category Comparison" subtitle="Hours tracked by category">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="label" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={{ stroke: '#374151' }} tickLine={false} />
          <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={{ stroke: '#374151' }} tickLine={false} unit="h" />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(129, 140, 248, 0.05)' }} />
          <Bar dataKey="hours" radius={[6, 6, 0, 0]} animationBegin={0} animationDuration={800} animationEasing="ease-out">
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
