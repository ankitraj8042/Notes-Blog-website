const Note = require('../models/Note');

// @desc    Get all notes
// @route   GET /api/notes
// @access  Public (with optional auth)
const getAllNotes = async (req, res) => {
  try {
    let query = {};

    if (req.user) {
      // Show public notes + user's own notes
      query = { $or: [{ userId: null }, { userId: req.user.id }] };
    } else {
      // Show only public notes
      query = { userId: null };
    }

    const notes = await Note.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error fetching notes',
      statusCode: 500
    });
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Public (with optional auth)
const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        error: 'Note not found',
        statusCode: 404
      });
    }

    // Check if user can access this note
    if (note.userId && (!req.user || note.userId.toString() !== req.user.id)) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to access this note',
        statusCode: 403
      });
    }

    res.json({
      success: true,
      data: note
    });
  } catch (error) {
    console.error('Get note error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: 'Note not found',
        statusCode: 404
      });
    }
    res.status(500).json({
      success: false,
      error: 'Server error fetching note',
      statusCode: 500
    });
  }
};

// @desc    Create new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const newNote = await Note.create({
      title,
      content,
      author: req.user.name,
      tags: tags || [],
      userId: req.user.id
    });

    res.status(201).json({
      success: true,
      message: 'Note created successfully',
      data: newNote
    });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error creating note',
      statusCode: 500
    });
  }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  try {
    let note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        error: 'Note not found',
        statusCode: 404
      });
    }

    // Check ownership
    if (note.userId && note.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this note',
        statusCode: 403
      });
    }

    const { title, content, tags } = req.body;

    note = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title: title || note.title,
        content: content || note.content,
        tags: tags !== undefined ? tags : note.tags
      },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Note updated successfully',
      data: note
    });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error updating note',
      statusCode: 500
    });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        error: 'Note not found',
        statusCode: 404
      });
    }

    // Check ownership
    if (note.userId && note.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this note',
        statusCode: 403
      });
    }

    await Note.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Note deleted successfully',
      data: {}
    });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error deleting note',
      statusCode: 500
    });
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
};
