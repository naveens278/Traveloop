const express = require('express');
const router = express.Router();
const { getDestinationsByTrip, addDestination, updateDestination, deleteDestination } = require('../controllers/destinationController');

router.get('/:tripId', getDestinationsByTrip);
router.post('/', addDestination);
router.put('/:id', updateDestination);
router.delete('/:id', deleteDestination);

module.exports = router;
