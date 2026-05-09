import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import ChartContainer from './ChartContainer';
import { getCategoryBreakdown } from '../../utils/helpers';
import { CHART_COLORS } from '../../utils/constants';

// ============================================================
// PieChartCard — pie chart showing category distribution by time
// ============================================================

/** Custom tooltip for the pie chart */
function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  const hrs = Math.floor(d.value / 60);
  const mins = d.value % 60;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 shadow-xl">
      <p className="text-sm text-gray-300">{d.name}</p>
      <p className="text-sm font-semibold" style={{ color: d.payload.fill }}>
        {hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`}
      </p>
    </div>
  );
}

export default function PieChartCard({ entries }) {
  const data = useMemo(() => getCategoryBreakdown(entries), [entries]);

  if (!data.length) {
    return (
      <ChartContainer title="Category Distribution" subtitle="Time spent per category">
        <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
          No data to display
        </div>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer title="Category Distribution" subtitle="Time spent per category">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="totalMinutes"
            nameKey="label"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            animationBegin={0}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={8}
            formatter={(value) => <span className="text-gray-400 text-xs">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
