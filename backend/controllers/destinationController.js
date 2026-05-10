const db = require('../config/db');

exports.getDestinationsByTrip = (req, res) => {
  const { tripId } = req.params;
  db.query('SELECT * FROM destinations WHERE trip_id = ? ORDER BY order_number', [tripId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.addDestination = (req, res) => {
  const { trip_id, city_name, country, arrival_date, departure_date, order_number } = req.body;
  const sql = 'INSERT INTO destinations (trip_id, city_name, country, arrival_date, departure_date, order_number) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [trip_id, city_name, country, arrival_date, departure_date, order_number], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Destination Added', id: result.insertId });
  });
};

exports.updateDestination = (req, res) => {
  const { id } = req.params;
  const { city_name, country, arrival_date, departure_date, order_number } = req.body;
  const sql = 'UPDATE destinations SET city_name = ?, country = ?, arrival_date = ?, departure_date = ?, order_number = ? WHERE id = ?';
  db.query(sql, [city_name, country, arrival_date, departure_date, order_number, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Destination Updated' });
  });
};

exports.deleteDestination = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM destinations WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Destination Deleted' });
  });
};
