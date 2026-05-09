import { useState } from 'react';
import { CATEGORIES, EMPTY_ENTRY } from '../../utils/constants';
import { useApp } from '../../context/AppContext';

// ============================================================
// EntryForm — handles both adding and editing entries
// Used inside the Modal on the Entries page
// ============================================================

export default function EntryForm({ entry = null, onClose }) {
  const { addEntry, updateEntry } = useApp();
  const isEditing = !!entry;

  const [form, setForm] = useState(
    entry
      ? { title: entry.title, category: entry.category, duration: entry.duration, date: entry.date, notes: entry.notes || '' }
      : { ...EMPTY_ENTRY, notes: '' }
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'duration' ? Number(value) : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (submitError) setSubmitError('');
  }

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.duration || form.duration < 1) errs.duration = 'Duration must be at least 1 minute';
    if (!form.date) errs.date = 'Date is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  /** Now properly async — awaits the API call before closing the modal */
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const data = { ...form, title: form.title.trim(), notes: form.notes.trim() };
      if (isEditing) {
        await updateEntry(entry.id, data);
      } else {
        await addEntry(data);
      }
      onClose();
    } catch (err) {
      setSubmitError(err.message || 'Failed to save entry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Deep work session"
          className={`w-full px-3 py-2 bg-gray-800 border rounded-lg text-gray-100 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors ${errors.title ? 'border-red-500' : 'border-gray-700'}`}
        />
        {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title}</p>}
      </div>

      {/* Category & Duration row */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1.5">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1.5">Duration (min)</label>
          <input
            type="number"
            name="duration"
            min={1}
            value={form.duration}
            onChange={handleChange}
            className={`w-full px-3 py-2 bg-gray-800 border rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors ${errors.duration ? 'border-red-500' : 'border-gray-700'}`}
          />
          {errors.duration && <p className="text-xs text-red-400 mt-1">{errors.duration}</p>}
        </div>
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className={`w-full px-3 py-2 bg-gray-800 border rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors ${errors.date ? 'border-red-500' : 'border-gray-700'}`}
        />
        {errors.date && <p className="text-xs text-red-400 mt-1">{errors.date}</p>}
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5">Notes (optional)</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={2}
          placeholder="Any additional notes..."
          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors resize-none"
        />
      </div>

      {/* Submit error */}
      {submitError && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-400">
          {submitError}
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        >
          {submitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Entry'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium rounded-lg border border-gray-700 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
