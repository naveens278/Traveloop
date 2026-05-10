const express = require('express');
const router = express.Router();
const { getBudgetsByTrip, addBudget, deleteBudget } = require('../controllers/budgetController');

router.get('/:tripId', getBudgetsByTrip);
router.post('/', addBudget);
router.delete('/:id', deleteBudget);

module.exports = router;
