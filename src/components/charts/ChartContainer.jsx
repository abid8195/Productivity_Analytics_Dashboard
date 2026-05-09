// ============================================================
// ChartContainer — responsive wrapper for Recharts charts
// ============================================================

export default function ChartContainer({ title, subtitle, children, className = '' }) {
  return (
    <div className={`bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors duration-300 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h3 className="text-base font-semibold text-gray-200">{title}</h3>}
          {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
      )}
      <div className="w-full">
        {children}
      </div>
    </div>
  );
}
