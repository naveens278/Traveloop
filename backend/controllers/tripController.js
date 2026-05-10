const db = require('../config/db')

exports.createTrip = (req, res) => {
  const {
    user_id = 1, // Default to 1 for testing if not sent by frontend
    trip_name,
    start_date,
    end_date,
    description
  } = req.body

  const sql = `
    INSERT INTO trips
    (user_id, trip_name, start_date, end_date, description)
    VALUES (?, ?, ?, ?, ?)
  `

  db.query(
    sql,
    [user_id, trip_name, start_date, end_date, description],
    (err, result) => {
      if (err) {
        console.error('Trip Creation Error:', err)
        return res.status(500).json({ message: err.sqlMessage || 'Database error during trip creation', error: err })
      }

      res.json({ message: 'Trip Created', tripId: result.insertId })
    }
  )
}

exports.getTrips = (req, res) => {
  db.query('SELECT * FROM trips ORDER BY created_at DESC', (err, result) => {
    if (err) return res.status(500).json(err)
    res.json(result)
  })
}

exports.getTripById = (req, res) => {
  const { id } = req.params
  db.query('SELECT * FROM trips WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err)
    res.json(result[0])
  })
}

exports.updateTrip = (req, res) => {
  const { id } = req.params
  const { trip_name, start_date, end_date, description } = req.body
  const sql = 'UPDATE trips SET trip_name = ?, start_date = ?, end_date = ?, description = ? WHERE id = ?'
  db.query(sql, [trip_name, start_date, end_date, description, id], (err, result) => {
    if (err) return res.status(500).json(err)
    res.json({ message: 'Trip updated' })
  })
}

exports.deleteTrip = (req, res) => {
  const { id } = req.params
  db.query('DELETE FROM trips WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err)
    res.json({ message: 'Trip deleted' })
  })
}