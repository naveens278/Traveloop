import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import api from '../../services/api'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiMapPin, FiCalendar, FiDollarSign, FiShare2, FiCheckSquare, FiFileText, FiPieChart } from 'react-icons/fi'
import './ItineraryView.css'

function ItineraryView() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [destinations, setDestinations] = useState([])
  const [activities, setActivities] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchItineraryData()
  }, [tripId])

  const fetchItineraryData = async () => {
    try {
      setLoading(true)
      const tripRes = await api.get(`/trips/${tripId}`)
      setTrip(tripRes.data)
      
      const destRes = await api.get(`/destinations/${tripId}`)
      const dests = destRes.data || []
      setDestinations(dests)

      const activitiesData = {}
      for (const dest of dests) {
        try {
          const actRes = await api.get(`/activities/${dest.id}`)
          activitiesData[dest.id] = actRes.data || []
        } catch (err) {
          activitiesData[dest.id] = []
        }
      }
      setActivities(activitiesData)
    } catch (err) {
      console.error('Failed to load itinerary:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')` }}><div className="dashboard-overlay"></div><div style={{ zIndex: 10, color: '#fff', textAlign: 'center', width: '100%', marginTop: '100px' }}>Curating your journey...</div></div>

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.94)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
          <button onClick={() => navigate(`/builder/${tripId}`)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
            <FiArrowLeft size={18} style={{ marginRight: '8px' }} /> Return to Builder
          </button>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button onClick={() => navigate(`/budget/${tripId}`)} className="nav-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiPieChart /> Budget</button>
            <button onClick={() => navigate(`/checklist/${tripId}`)} className="nav-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCheckSquare /> Checklist</button>
            <button onClick={() => navigate(`/notes/${tripId}`)} className="nav-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiFileText /> Notes</button>
          </div>
        </div>

        {trip && (
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <p style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.8rem', marginBottom: '15px' }}>Luxury Journey</p>
            <h1 className="serif" style={{ fontSize: '4.5rem', marginBottom: '20px', lineHeight: '1.1' }}>{trip.trip_name}</h1>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiCalendar /> {new Date(trip.start_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiMapPin /> {destinations.length} Stops</span>
            </div>
          </div>
        )}

        <div className="itinerary-timeline">
          {destinations.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px' }} className="glass-panel">
              <p style={{ color: 'var(--text-secondary)' }}>Your itinerary is currently a blank canvas.</p>
              <button onClick={() => navigate(`/builder/${tripId}`)} className="luxury-button" style={{ marginTop: '20px' }}>Start Building</button>
            </div>
          ) : (
            destinations.map((dest, i) => (
              <motion.div 
                key={dest.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="timeline-stop"
              >
                <div className="stop-marker">
                  <div className="marker-dot"></div>
                  <div className="marker-line"></div>
                </div>
                
                <div className="stop-content">
                  <div className="stop-header">
                    <h2 className="serif" style={{ fontSize: '2.2rem' }}>{dest.city_name}</h2>
                    <p className="stop-dates">
                      {new Date(dest.arrival_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} — {new Date(dest.departure_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                    </p>
                  </div>

                  <div className="activity-grid">
                    {activities[dest.id] && activities[dest.id].length > 0 ? (
                      activities[dest.id].map((act, idx) => (
                        <motion.div 
                          key={act.id}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="view-activity-card glass-panel"
                        >
                          <div className="act-type-tag">{act.category}</div>
                          <h4>{act.activity_name}</h4>
                          <div className="act-meta">
                            <span>{act.duration}</span>
                            {act.cost > 0 && <span>• Rs. {act.cost}</span>}
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>No specific activities listed for this stop.</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
        
        <div style={{ marginTop: '100px', textAlign: 'center', paddingBottom: '60px' }}>
          <button className="luxury-button" onClick={() => window.print()} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <FiShare2 /> Export Itinerary
          </button>
        </div>
      </div>
    </div>
  )
}

export default ItineraryView
