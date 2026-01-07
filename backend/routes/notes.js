const express = require('express');
const router = express.Router();
const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
} = require('../controllers/notesController');
const { validateNote, validateNoteUpdate, validateNoteId } = require('../middleware/validation');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

// @route   GET /api/notes
// @desc    Get all notes
// @access  Public (shows public notes, or user's notes if authenticated)
router.get('/', optionalAuth, getAllNotes);

// @route   GET /api/notes/:id
// @desc    Get single note
// @access  Public (with authorization check for private notes)
router.get('/:id', validateNoteId, optionalAuth, getNoteById);

// @route   POST /api/notes
// @desc    Create new note
// @access  Private
router.post('/', authenticateToken, validateNote, createNote);

// @route   PUT /api/notes/:id
// @desc    Update note
// @access  Private (owner only)
router.put('/:id', authenticateToken, validateNoteId, validateNoteUpdate, updateNote);

// @route   DELETE /api/notes/:id
// @desc    Delete note
// @access  Private (owner only)
router.delete('/:id', authenticateToken, validateNoteId, deleteNote);

module.exports = router;
