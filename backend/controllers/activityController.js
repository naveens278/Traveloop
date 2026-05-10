const db = require('../config/db');

exports.getActivitiesByDestination = (req, res) => {
  const { destId } = req.params;
  db.query('SELECT * FROM activities WHERE destination_id = ? ORDER BY activity_date', [destId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.addActivity = (req, res) => {
  const { destination_id, activity_name, category, cost, duration, activity_date } = req.body;
  const sql = 'INSERT INTO activities (destination_id, activity_name, category, cost, duration, activity_date) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [destination_id, activity_name, category, cost, duration, activity_date], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Activity Added', id: result.insertId });
  });
};

exports.updateActivity = (req, res) => {
  const { id } = req.params;
  const { activity_name, category, cost, duration, activity_date } = req.body;
  const sql = 'UPDATE activities SET activity_name = ?, category = ?, cost = ?, duration = ?, activity_date = ? WHERE id = ?';
  db.query(sql, [activity_name, category, cost, duration, activity_date, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Activity Updated' });
  });
};

exports.deleteActivity = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM activities WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Activity Deleted' });
  });
};
