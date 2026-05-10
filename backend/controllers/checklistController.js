const db = require('../config/db');

exports.getChecklistByTrip = (req, res) => {
  const { tripId } = req.params;
  db.query('SELECT * FROM checklist WHERE trip_id = ?', [tripId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.addChecklistItem = (req, res) => {
  const { trip_id, item_name, category } = req.body;
  const sql = 'INSERT INTO checklist (trip_id, item_name, category) VALUES (?, ?, ?)';
  db.query(sql, [trip_id, item_name, category], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Item Added', id: result.insertId });
  });
};

exports.toggleChecklistItem = (req, res) => {
  const { id } = req.params;
  const { packed } = req.body;
  db.query('UPDATE checklist SET is_packed = ? WHERE id = ?', [packed, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Item Updated' });
  });
};
exports.deleteChecklistItem = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM checklist WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Item Deleted' });
  });
};
