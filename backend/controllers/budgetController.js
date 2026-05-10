const db = require('../config/db');

exports.getBudgetsByTrip = (req, res) => {
  const { tripId } = req.params;
  db.query('SELECT * FROM budgets WHERE trip_id = ?', [tripId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.addBudget = (req, res) => {
  const { trip_id, category, item_name, amount } = req.body;
  const sql = 'INSERT INTO budgets (trip_id, category, item_name, amount) VALUES (?, ?, ?, ?)';
  db.query(sql, [trip_id, category, item_name, amount], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Budget Item Added', id: result.insertId });
  });
};

exports.deleteBudget = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM budgets WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Budget Item Deleted' });
  });
};
