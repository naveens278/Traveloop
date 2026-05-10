const db = require('../config/db');

exports.getNotesByTrip = (req, res) => {
  const { tripId } = req.params;
  db.query('SELECT * FROM notes WHERE trip_id = ? ORDER BY created_at DESC', [tripId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.addNote = (req, res) => {
  const { trip_id, note_text } = req.body;
  const sql = 'INSERT INTO notes (trip_id, note_text) VALUES (?, ?)';
  db.query(sql, [trip_id, note_text], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Note Added', id: result.insertId });
  });
};

exports.updateNote = (req, res) => {
  const { id } = req.params;
  const { note_text } = req.body;
  const sql = 'UPDATE notes SET note_text = ? WHERE id = ?';
  db.query(sql, [note_text, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Note Updated' });
  });
};

exports.deleteNote = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM notes WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Note Deleted' });
  });
};
