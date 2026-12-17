import { useEffect, useMemo, useState } from 'react';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import { formatDateDDMMYYYY, INITIAL_NOTES } from './data/initialNotes';
import { downloadMarkdown, downloadPdf } from './utils/exportNotes';

const STORAGE_KEY = 'notenest_notes_v1';

function loadStoredNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_NOTES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_NOTES;
    return parsed;
  } catch {
    return INITIAL_NOTES;
  }
}

export default function App() {
  const [notes, setNotes] = useState(loadStoredNotes);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const availableTags = useMemo(() => {
    const baseTags = ['All', 'Personal', 'Study'];
    const extras = new Set();
    notes.forEach((note) => {
      note.tags.forEach((tag) => {
        if (!baseTags.includes(tag)) {
          extras.add(tag);
        }
      });
    });
    return [...baseTags, ...Array.from(extras)];
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...notes]
      .filter((note) => {
        const matchesTag =
          activeTag === 'All' ||
          note.tags.some(
            (tag) => tag.toLowerCase() === activeTag.toLowerCase()
          );
        if (!matchesTag) return false;

        if (!query) return true;
        return (
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          note.tags.some((tag) => tag.toLowerCase().includes(query))
        );
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [notes, activeTag, searchQuery]);

  const handleOpenNew = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };

  const handleSaveNote = (noteData) => {
    if (noteData.id) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === noteData.id
            ? {
                ...note,
                title: noteData.title,
                content: noteData.content,
                tags: noteData.tags,
                color: noteData.color,
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: `note-${Date.now()}`,
        title: noteData.title,
        content: noteData.content,
        tags: noteData.tags,
        color: noteData.color,
        date: formatDateDDMMYYYY(new Date()),
        pinned: false,
      };
      setNotes((prev) => [newNote, ...prev]);
    }
    handleCloseModal();
  };

  const handleTogglePin = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div className="page-wrapper">
      <main className="app">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-leaf" aria-hidden="true">
              🌿
            </span>{' '}
            NoteNest
          </h1>
          <p className="app-subtitle">Your thoughts, beautifully organised.</p>
        </header>

        <div className="action-bar">
          <button type="button" className="pill-btn" onClick={handleOpenNew}>
            + New Note
          </button>
          <button
            type="button"
            className="pill-btn"
            onClick={() => downloadMarkdown(notes)}
          >
            Download All Notes (.md)
          </button>
          <button
            type="button"
            className="pill-btn"
            onClick={() => downloadPdf(notes)}
          >
            Download Notes as PDF
          </button>
        </div>

        <div className="search-wrap">
          <input
            type="search"
            className="search"
            placeholder="🔍 Search your notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search your notes"
          />
        </div>

        <div className="tag-filters" role="tablist" aria-label="Filter by tag">
          {availableTags.map((tag) => (
            <button
              key={tag}
              type="button"
              role="tab"
              aria-selected={activeTag === tag}
              className={`tag-pill${activeTag === tag ? ' active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {filteredNotes.length > 0 ? (
          <section className="notes" aria-label="Notes grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onTogglePin={handleTogglePin}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <p>No notes match your search or selected category.</p>
          </div>
        )}
      </main>

      {isModalOpen && (
        <NoteModal
          initialNote={editingNote}
          onClose={handleCloseModal}
          onSave={handleSaveNote}
        />
      )}
    </div>
  );
}
