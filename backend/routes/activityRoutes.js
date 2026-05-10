const express = require('express');
const router = express.Router();
const { getActivitiesByDestination, addActivity, updateActivity, deleteActivity } = require('../controllers/activityController');

router.get('/:destId', getActivitiesByDestination);
router.post('/', addActivity);
router.put('/:id', updateActivity);
router.delete('/:id', deleteActivity);

module.exports = router;
