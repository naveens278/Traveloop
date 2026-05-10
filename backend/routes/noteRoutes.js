const express = require('express');
const router = express.Router();
const { getNotesByTrip, addNote, updateNote, deleteNote } = require('../controllers/noteController');

router.get('/:tripId', getNotesByTrip);
router.post('/', addNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports = router;
