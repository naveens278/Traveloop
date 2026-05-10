const express = require('express');
const router = express.Router();
const { getChecklistByTrip, addChecklistItem, toggleChecklistItem, deleteChecklistItem } = require('../controllers/checklistController');

router.get('/:tripId', getChecklistByTrip);
router.post('/', addChecklistItem);
router.put('/:id', toggleChecklistItem);
router.delete('/:id', deleteChecklistItem);

module.exports = router;
