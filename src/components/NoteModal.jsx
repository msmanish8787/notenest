import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { PASTEL_COLORS } from '../data/initialNotes';

export default function NoteModal({ initialNote, onClose, onSave }) {
  const isEditing = Boolean(initialNote);
  const [tagsInput, setTagsInput] = useState(
    initialNote ? initialNote.tags.join(', ') : 'Personal'
  );
  const [color, setColor] = useState(initialNote ? initialNote.color : '#fff2b3');
  const [title, setTitle] = useState(initialNote ? initialNote.title : '');
  const [content, setContent] = useState(initialNote ? initialNote.content : '');
  const [mode, setMode] = useState('edit');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const parsedTags = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    onSave({
      id: initialNote ? initialNote.id : undefined,
      title: trimmedTitle,
      content: content.trim(),
      tags: parsedTags.length > 0 ? parsedTags : ['Personal'],
      color,
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="composer-heading"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="composer">
        <div className="composer-header">
          <h2 id="composer-heading">
            {isEditing ? 'Edit note' : 'Create a new note'}
          </h2>
          <button
            type="button"
            className="pill-btn close-btn"
            onClick={onClose}
          >
            ✖ Close
          </button>
        </div>

        <form className="composer-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="composer-input"
            placeholder="Enter tags (comma separated)"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
          />

          <div className="color-picker-block">
            <label className="color-picker-label" htmlFor="note-color-input">
              <span>Choose note colour:</span>
              <div className="color-swatches">
                {PASTEL_COLORS.map((preset) => (
                  <button
                    key={preset.hex}
                    type="button"
                    className={`color-swatch${
                      color.toLowerCase() === preset.hex ? ' active' : ''
                    }`}
                    style={{ backgroundColor: preset.hex }}
                    title={preset.name}
                    aria-label={preset.name}
                    onClick={() => setColor(preset.hex)}
                  />
                ))}
              </div>
            </label>
            <div className="color-input-wrapper">
              <input
                id="note-color-input"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </div>
          </div>

          <input
            type="text"
            className="composer-input"
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="preview-buttons">
            <button
              type="button"
              className="mode-btn"
              disabled={mode === 'edit'}
              onClick={() => setMode('edit')}
            >
              Edit
            </button>
            <button
              type="button"
              className="mode-btn"
              disabled={mode === 'preview'}
              onClick={() => setMode('preview')}
            >
              Preview
            </button>
          </div>

          {mode === 'edit' ? (
            <textarea
              className="composer-textarea"
              placeholder="Write your thoughts using Markdown..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
            />
          ) : (
            <div
              className="composer-preview"
              style={{ backgroundColor: color }}
            >
              {content.trim() ? (
                <ReactMarkdown>{content}</ReactMarkdown>
              ) : (
                <p className="preview-empty">Nothing to preview yet...</p>
              )}
            </div>
          )}

          <button type="submit" className="pill-btn submit-btn">
            {isEditing ? 'Save Changes' : '+ Add Note'}
          </button>
        </form>
      </section>
    </div>
  );
}
