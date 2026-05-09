import EntryList from '../components/entries/EntryList';

// ============================================================
// Entries — page for managing productivity entries (CRUD)
// ============================================================

export default function Entries() {
  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-500">
        Add, edit, and delete your productivity sessions. Use filters to find specific entries.
      </p>
      <EntryList />
    </div>
  );
}
