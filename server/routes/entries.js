import { Router } from 'express';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

// ============================================================
// Entries API routes — full CRUD, scoped to the authenticated user
// All routes require authentication
// ============================================================

// Allowed category values for validation
const ALLOWED_CATEGORIES = ['work', 'study', 'exercise', 'personal', 'meeting', 'other'];

// Validate YYYY-MM-DD date format
function isValidDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return false;
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

const router = Router();

// Protect all entries routes
router.use(authMiddleware);

/** GET /api/entries — get all entries for the current user */
router.get('/', (req, res) => {
  try {
    const entries = db.prepare(
      'SELECT id, title, category, duration, date, notes, created_at FROM entries WHERE user_id = ? ORDER BY date DESC, created_at DESC'
    ).all(req.user.id);

    res.json({ entries });
  } catch (err) {
    console.error('Get entries error:', err);
    res.status(500).json({ error: 'Failed to fetch entries.' });
  }
});

/** POST /api/entries — create a new entry */
router.post('/', (req, res) => {
  try {
    const { id, title, category, duration, date, notes } = req.body;

    // Validation
    if (!title?.trim()) {
      return res.status(400).json({ error: 'Title is required.' });
    }
    if (!duration || duration < 1) {
      return res.status(400).json({ error: 'Duration must be at least 1 minute.' });
    }
    if (!date || !isValidDate(date)) {
      return res.status(400).json({ error: 'A valid date (YYYY-MM-DD) is required.' });
    }
    // Validate category against allowed values
    const safeCategory = ALLOWED_CATEGORIES.includes(category) ? category : 'other';

    db.prepare(
      'INSERT INTO entries (id, user_id, title, category, duration, date, notes) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(
      id,
      req.user.id,
      title.trim(),
      safeCategory,
      duration,
      date,
      notes?.trim() || ''
    );

    // Return the created entry
    const entry = db.prepare('SELECT * FROM entries WHERE id = ?').get(id);
    res.status(201).json({ entry });
  } catch (err) {
    console.error('Create entry error:', err);
    res.status(500).json({ error: 'Failed to create entry.' });
  }
});

/** PUT /api/entries/:id — update an entry (only if owned by user) */
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, duration, date, notes } = req.body;

    // Check ownership
    const existing = db.prepare('SELECT * FROM entries WHERE id = ? AND user_id = ?').get(id, req.user.id);
    if (!existing) {
      return res.status(404).json({ error: 'Entry not found.' });
    }

    // Validate date if provided
    if (date !== undefined && !isValidDate(date)) {
      return res.status(400).json({ error: 'A valid date (YYYY-MM-DD) is required.' });
    }

    // Validate category against allowed values
    const safeCategory = (category !== undefined)
      ? (ALLOWED_CATEGORIES.includes(category) ? category : existing.category)
      : existing.category;

    db.prepare(
      'UPDATE entries SET title = ?, category = ?, duration = ?, date = ?, notes = ? WHERE id = ? AND user_id = ?'
    ).run(
      title?.trim() || existing.title,
      safeCategory,
      duration || existing.duration,
      date || existing.date,
      notes !== undefined ? notes.trim() : existing.notes,
      id,
      req.user.id
    );

    const updated = db.prepare('SELECT * FROM entries WHERE id = ?').get(id);
    res.json({ entry: updated });
  } catch (err) {
    console.error('Update entry error:', err);
    res.status(500).json({ error: 'Failed to update entry.' });
  }
});

/** DELETE /api/entries/:id — delete an entry (only if owned by user) */
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;

    const existing = db.prepare('SELECT * FROM entries WHERE id = ? AND user_id = ?').get(id, req.user.id);
    if (!existing) {
      return res.status(404).json({ error: 'Entry not found.' });
    }

    db.prepare('DELETE FROM entries WHERE id = ? AND user_id = ?').run(id, req.user.id);
    res.json({ success: true });
  } catch (err) {
    console.error('Delete entry error:', err);
    res.status(500).json({ error: 'Failed to delete entry.' });
  }
});

export default router;
