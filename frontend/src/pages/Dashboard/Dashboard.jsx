import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../../services/api'
import { FiPlus, FiMap, FiCompass, FiSettings, FiCalendar, FiArrowRight, FiUser, FiSearch } from 'react-icons/fi'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const [trips, setTrips] = useState([])
  const [stats, setStats] = useState({ upcomingTrips: 0, totalDays: 0 })

  useEffect(() => {
    fetchTripsData()
  }, [])

  const fetchTripsData = async () => {
    try {
      const response = await api.get('/trips')
      const tripsData = response.data
      setTrips(tripsData)
      
      const upcomingTrips = tripsData.filter(trip => new Date(trip.start_date) > new Date()).length
      const totalDays = tripsData.reduce((sum, trip) => {
        const start = new Date(trip.start_date)
        const end = new Date(trip.end_date)
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
        return sum + (isNaN(days) ? 0 : days)
      }, 0)
      
      setStats({ upcomingTrips, totalDays })
    } catch (error) {
      console.error('Failed to fetch trips:', error)
    }
  }

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')` }}>
      <div className="dashboard-overlay"></div>
      
      <div className="dashboard-content">
        {/* Navigation */}
        <div className="nav-pills">
          <button className="nav-pill active">Dashboard</button>
          <button className="nav-pill" onClick={() => navigate('/my-trips')}>My Trips</button>
          <button className="nav-pill" onClick={() => navigate('/create-trip')}>Create Trip</button>
          <button className="nav-pill" onClick={() => navigate('/profile')}>Profile</button>
        </div>

        {/* Left Panel */}
        <div className="side-panel">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="panel-card"
          >
            <img src="/images/Coorg-1.jpg" alt="Coorg" className="card-img" />
            <div className="card-overlay">
              <p style={{ color: 'var(--accent-gold)', fontWeight: 'bold' }}>Rs. 36,100</p>
              <p style={{ fontSize: '0.7rem', opacity: 0.8 }}>PER PERSON</p>
              <h3 style={{ marginTop: '15px' }}>Coorg Wellness Retreat</h3>
              <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>24 Jul - 28 Jul</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="panel-card"
          >
            <img src="/images/Santorini.jpg" alt="Santorini" className="card-img" />
            <div className="card-overlay">
              <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Our Recommendation</p>
              <h3 style={{ marginTop: '5px' }}>Santorini</h3>
              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <span style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '10px' }}>Europe</span>
                <span style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '10px' }}>High</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Central Hero */}
        <div className="hero-section">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hero-subtitle"
          >
            Curated Luxury Journeys
          </motion.p>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="hero-title serif"
          >
            WELCOME BACK,<br />MR. TRAVELLER
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hero-description"
          >
            Review your upcoming escapes, revisit recent plans, and explore the next destination with a dashboard that keeps inspiration and action in one refined flow.
          </motion.p>
          
          <div className="hero-ctas">
            <button className="luxury-button" onClick={() => navigate('/create-trip')}>Plan New Trip</button>
            <button className="luxury-button secondary" onClick={() => navigate('/my-trips')}>My Trips</button>
          </div>

          <div style={{ display: 'flex', gap: '30px', marginTop: '40px' }}>
            <button onClick={() => navigate('/search/city')} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '0.85rem', cursor: 'pointer', opacity: 0.7 }}>Review Wishlist</button>
            <button onClick={() => navigate('/my-trips')} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '0.85rem', cursor: 'pointer', opacity: 0.7 }}>Budget Snapshot</button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="side-panel">
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="panel-card"
          >
            <img src="/images/Marina Bay.jpg" alt="Marina Bay" className="card-img" />
            <div className="card-overlay">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <p style={{ fontSize: '0.7rem' }}>Top Cities To Travel</p>
                  <h3 style={{ marginTop: '5px' }}>Marina Bay</h3>
                  <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Singapore</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  4.7
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Trips Panel */}
        <div className="recent-trips-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>Recent Trips</h4>
            </div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Your Planning Momentum</p>
          </div>

          <div className="trip-grid">
            {trips.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', width: '100%', color: 'var(--text-muted)' }}>
                No recent trips. Start planning your first escape!
              </div>
            ) : (
              trips.slice(0, 3).map((trip, idx) => (
                <div key={trip.id} className="trip-card-mini" onClick={() => navigate(`/itinerary/${trip.id}`)} style={{ cursor: 'pointer' }}>
                  <span className={`status-badge ${idx === 0 ? 'drafted' : 'upcoming'}`}>
                    {idx === 0 ? 'Drafted' : 'Upcoming'}
                  </span>
                  <h4 style={{ margin: '10px 0' }}>{trip.trip_name}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {new Date(trip.start_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} - {new Date(trip.end_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="ai-trigger">AI</div>
    </div>
  )
}

export default Dashboard