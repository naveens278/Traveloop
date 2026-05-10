const mysql = require('mysql2')
require('dotenv').config()

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

try {
  db.connect((err) => {
    if (err) {
      console.error('Database Connection Error:', err.message)
      console.log('Server will continue but database features may be unavailable.')
    } else {
      console.log('Connected to MySQL Server')
      db.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`, (err) => {
        if (err) {
          console.error('Error creating database:', err.message)
        } else {
          db.changeUser({ database: process.env.DB_NAME }, (err) => {
            if (err) {
              console.error('Error switching to database:', err.message)
            } else {
              console.log(`Using Database: ${process.env.DB_NAME}`)
              try {
                const setupDatabase = require('./setupDb')
                setupDatabase(db)
              } catch (setupErr) {
                console.error('Error in setupDatabase:', setupErr.message)
              }
            }
          })
        }
      })
    }
  })
} catch (fatalErr) {
  console.error('Fatal Database Error:', fatalErr.message)
}

module.exports = db