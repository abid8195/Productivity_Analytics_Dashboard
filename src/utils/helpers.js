import { CATEGORIES } from './constants';

// ============================================================
// Shared helper functions used across the application
// ============================================================

/**
 * Format a number of minutes into a human-readable string.
 * E.g., 90 → "1h 30m", 45 → "45m"
 */
export function formatDuration(minutes) {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

/**
 * Get the total minutes across an array of entries.
 */
export function getTotalMinutes(entries) {
  return entries.reduce((sum, e) => sum + (e.duration || 0), 0);
}

/**
 * Group entries by category and return { category, totalMinutes, count }.
 */
export function getCategoryBreakdown(entries) {
  return CATEGORIES.map((cat) => {
    const matching = entries.filter((e) => e.category === cat.value);
    return {
      category: cat.value,
      label: cat.label,
      color: cat.color,
      totalMinutes: getTotalMinutes(matching),
      count: matching.length,
    };
  }).filter((g) => g.count > 0);
}

/**
 * Group entries by date and return an array sorted by date ascending.
 */
export function getDailyBreakdown(entries) {
  const map = {};
  entries.forEach((e) => {
    map[e.date] = (map[e.date] || 0) + (e.duration || 0);
  });
  return Object.entries(map)
    .map(([date, totalMinutes]) => ({ date, totalMinutes }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Generate a unique ID for new entries.
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/**
 * Filter entries by search query, category, and date range.
 */
export function filterEntries(entries, { search, category, dateFrom, dateTo }) {
  return entries.filter((entry) => {
    // Search filter — match title or notes
    if (search) {
      const q = search.toLowerCase();
      const matchesTitle = entry.title.toLowerCase().includes(q);
      const matchesNotes = entry.notes?.toLowerCase().includes(q);
      if (!matchesTitle && !matchesNotes) return false;
    }
    // Category filter
    if (category && category !== 'all' && entry.category !== category) return false;
    // Date range filter
    if (dateFrom && entry.date < dateFrom) return false;
    if (dateTo && entry.date > dateTo) return false;
    return true;
  });
}
