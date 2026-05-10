const express = require('express')
const cors = require('cors')
const path = require('path')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const tripRoutes = require('./routes/tripRoutes')
const destinationRoutes = require('./routes/destinationRoutes')
const activityRoutes = require('./routes/activityRoutes')
const budgetRoutes = require('./routes/budgetRoutes')
const checklistRoutes = require('./routes/checklistRoutes')
const noteRoutes = require('./routes/noteRoutes')

const app = express()

// Database is initialized automatically in config/db.js

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'traveloop-backend' })
})

app.use('/api/auth', authRoutes)
app.use('/api/trips', tripRoutes)
app.use('/api/destinations', destinationRoutes)
app.use('/api/activities', activityRoutes)
app.use('/api/budgets', budgetRoutes)
app.use('/api/checklists', checklistRoutes)
app.use('/api/notes', noteRoutes)


app.use((err, req, res, next) => {
  console.error('Backend Error:', err);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server Running on http://127.0.0.1:${PORT}`)
})
