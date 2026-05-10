import { useEffect, useState } from 'react'
import api from '../../services/api'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiMap, FiCalendar, FiEdit2, FiEye, FiTrash2, FiPlus } from 'react-icons/fi'
import './MyTrips.css'

function MyTrips() {
  const navigate = useNavigate()
  const [trips, setTrips] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    try {
      const response = await api.get('/trips')
      setTrips(response.data)
    } catch (error) {
      console.error('Failed to fetch trips:', error)
    }
  }

  const handleDeleteTrip = async (tripId) => {
    if (!window.confirm('Are you sure you want to delete this trip?')) return
    try {
      await api.delete(`/trips/${tripId}`)
      setTrips(trips.filter(trip => trip.id !== tripId))
    } catch (error) {
      console.error('Error deleting trip:', error)
      alert('Failed to delete trip')
    }
  }

  const getTripStatus = (trip) => {
    const now = new Date()
    const start = new Date(trip.start_date)
    const end = new Date(trip.end_date)
    
    if (now < start) return { status: 'Upcoming', color: 'var(--accent-blue)' }
    if (now > end) return { status: 'Completed', color: '#10b981' }
    return { status: 'Ongoing', color: 'var(--accent-gold)' }
  }

  const getFilteredTrips = () => {
    const now = new Date()
    return trips.filter(trip => {
      const start = new Date(trip.start_date)
      const end = new Date(trip.end_date)
      
      if (filter === 'upcoming') return now < start
      if (filter === 'ongoing') return now >= start && now <= end
      if (filter === 'completed') return now > end
      return true
    })
  }

  const getDaysCount = (trip) => {
    const start = new Date(trip.start_date)
    const end = new Date(trip.end_date)
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
    return Math.max(0, days)
  }

  const filteredTrips = getFilteredTrips()

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px', minHeight: '100vh', display: 'block' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.9)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px' }}>
          <div>
            <button 
              onClick={() => navigate('/dashboard')} 
              style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '20px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}
            >
              <FiArrowLeft size={18} style={{ marginRight: '8px' }} /> Dashboard
            </button>
            <h1 className="serif" style={{ fontSize: '3.5rem', color: '#fff' }}>Your Collection</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{trips.length} Curated Experiences</p>
          </div>
          <button
            onClick={() => navigate('/create-trip')}
            className="luxury-button"
            style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <FiPlus size={20} /> Plan New Escape
          </button>
        </div>

        {/* Filter Bar */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '40px' }}>
          {['all', 'upcoming', 'ongoing', 'completed'].map(option => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              style={{
                padding: '8px 20px',
                borderRadius: '20px',
                border: '1px solid',
                borderColor: filter === option ? 'var(--accent-gold)' : 'var(--glass-border)',
                background: filter === option ? 'var(--accent-gold)' : 'transparent',
                color: filter === option ? '#000' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                transition: 'all 0.3s'
              }}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Trips Grid */}
        {filteredTrips.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>No trips found in this category.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
            {filteredTrips.map((trip, i) => {
              const status = getTripStatus(trip)
              const days = getDaysCount(trip)
              
              return (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel"
                  style={{ padding: '30px', display: 'flex', flexDirection: 'column', height: '100%' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <span style={{ fontSize: '0.7rem', color: status.color, textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>
                      {status.status}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {days} DAYS
                    </span>
                  </div>

                  <h3 className="serif" style={{ fontSize: '1.8rem', marginBottom: '15px', color: 'var(--accent-gold)' }}>{trip.trip_name}</h3>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
                    <FiCalendar size={16} />
                    {new Date(trip.start_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} - {new Date(trip.end_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </div>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '30px', flex: 1 }}>
                    {trip.description || 'No description provided for this luxury escape.'}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <button 
                      onClick={() => navigate(`/itinerary/${trip.id}`)}
                      className="luxury-button"
                      style={{ fontSize: '0.8rem', padding: '10px' }}
                    >
                      View Details
                    </button>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button 
                        onClick={() => navigate(`/builder/${trip.id}`)}
                        style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', borderRadius: '30px', cursor: 'pointer' }}
                        title="Edit"
                      >
                        <FiEdit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteTrip(trip.id)}
                        style={{ flex: 1, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444', borderRadius: '30px', cursor: 'pointer' }}
                        title="Delete"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyTrips