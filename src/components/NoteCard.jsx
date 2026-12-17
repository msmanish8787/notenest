import ReactMarkdown from 'react-markdown';
import { formatDateDDMMYYYY } from '../data/initialNotes';

export default function NoteCard({ note, onTogglePin, onEdit, onDelete }) {
  const formattedDate = formatDateDDMMYYYY(note.date);
  const tagText = note.tags.length > 0 ? note.tags.join(', ') : 'Personal';

  return (
    <article
      className={`note${note.pinned ? ' note-pinned' : ''}`}
      style={{ backgroundColor: note.color }}
    >
      {note.pinned && <span className="pin-badge">📌 Pinned</span>}

      <h3 className="note-title">{note.title}</h3>

      <div className="note-content">
        <ReactMarkdown>{note.content}</ReactMarkdown>
      </div>

      <small className="note-meta">
        {formattedDate} · {tagText}
      </small>

      <div className="note-actions">
        <button
          type="button"
          className="note-btn"
          onClick={() => onTogglePin(note.id)}
          title={note.pinned ? 'Unpin note' : 'Pin note'}
        >
          {note.pinned ? '📌 Unpin' : '📍 Pin'}
        </button>
        <button
          type="button"
          className="note-btn"
          onClick={() => onEdit(note)}
          title="Edit note"
        >
          ✏️ Edit
        </button>
        <button
          type="button"
          className="note-btn"
          onClick={() => onDelete(note.id)}
          title="Delete note"
        >
          🗑 Delete
        </button>
      </div>
    </article>
  );
}
