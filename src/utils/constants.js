// ============================================================
// App-wide constants — categories, colors, and default values
// ============================================================

/** Available productivity categories with display info */
export const CATEGORIES = [
  { value: 'work', label: 'Work', color: '#818cf8', bgColor: 'rgba(129, 140, 248, 0.15)' },
  { value: 'study', label: 'Study', color: '#34d399', bgColor: 'rgba(52, 211, 153, 0.15)' },
  { value: 'exercise', label: 'Exercise', color: '#fbbf24', bgColor: 'rgba(251, 191, 36, 0.15)' },
  { value: 'personal', label: 'Personal', color: '#f472b6', bgColor: 'rgba(244, 114, 182, 0.15)' },
  { value: 'meeting', label: 'Meeting', color: '#a78bfa', bgColor: 'rgba(167, 139, 250, 0.15)' },
  { value: 'other', label: 'Other', color: '#94a3b8', bgColor: 'rgba(148, 163, 184, 0.15)' },
];

/** Chart color palette — matches category colors */
export const CHART_COLORS = [
  '#818cf8', '#34d399', '#fbbf24', '#f472b6', '#a78bfa', '#94a3b8',
];

/** LocalStorage key for the JWT auth token */
export const TOKEN_KEY = 'prodtrack-token';

/** Default empty entry template */
export const EMPTY_ENTRY = {
  title: '',
  category: 'work',
  duration: 30,       // minutes
  date: new Date().toISOString().split('T')[0],
  notes: '',
};
