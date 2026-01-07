import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { notesAPI } from './api';

// Navbar Component
function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">
          <span className="navbar-brand-icon">📝</span>
          <span>NotesApp</span>
        </div>

        <div className="navbar-user">
          <div className="user-info">
            <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <span>{user?.name}</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

// Note Modal Component
function NoteModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [tags, setTags] = useState(note?.tags?.join(', ') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isEditing = !!note?.id;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const tagArray = tags.split(',').map(t => t.trim()).filter(t => t);

    try {
      let res;
      if (isEditing) {
        res = await notesAPI.update(note.id, { title, content, tags: tagArray });
      } else {
        res = await notesAPI.create(title, content, tagArray);
      }

      if (res.success) {
        onSave();
      } else {
        setError(res.error || 'Failed to save note');
      }
    } catch (err) {
      setError('An error occurred');
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isEditing ? '✏️ Edit Note' : '➕ New Note'}</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="alert alert-error">{error}</div>}

            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea
                className="form-input form-textarea"
                placeholder="Write your note content..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tags (comma separated)</label>
              <input
                type="text"
                className="form-input"
                placeholder="work, personal, ideas"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : (isEditing ? 'Save Changes' : 'Create Note')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Note Card Component
function NoteCard({ note, onEdit, onDelete }) {
  const { user } = useAuth();
  const isOwner = user && note.userId === user.id;

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="note-card">
      <h3 className="note-title">{note.title}</h3>
      <p className="note-content">{note.content}</p>

      {note.tags?.length > 0 && (
        <div className="note-tags">
          {note.tags.map((tag, i) => (
            <span key={i} className="note-tag">{tag}</span>
          ))}
        </div>
      )}

      <div className="note-meta">
        <span>📅 {formatDate(note.createdAt)}</span>
        {isOwner && (
          <div className="note-actions">
            <button className="btn btn-ghost btn-sm" onClick={() => onEdit(note)}>
              ✏️ Edit
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => onDelete(note.id)}>
              🗑️ Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Main Dashboard Component
export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    const res = await notesAPI.getAll();
    if (res.success) {
      setNotes(res.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleCreate = () => {
    setEditingNote(null);
    setShowModal(true);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this note?')) {
      const res = await notesAPI.delete(id);
      if (res.success) {
        fetchNotes();
      }
    }
  };

  const handleSave = () => {
    setShowModal(false);
    setEditingNote(null);
    fetchNotes();
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <div className="notes-header">
          <h1 className="notes-title">
            My Notes
            <span className="notes-count">({notes.length})</span>
          </h1>
          <button className="btn btn-primary" onClick={handleCreate}>
            ➕ New Note
          </button>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3 className="empty-title">No notes yet</h3>
            <p className="empty-description">Create your first note to get started!</p>
            <button className="btn btn-primary" onClick={handleCreate}>
              ➕ Create Note
            </button>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <NoteModal
          note={editingNote}
          onClose={() => { setShowModal(false); setEditingNote(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
