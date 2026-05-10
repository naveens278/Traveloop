import { useState } from 'react'
import api from '../../services/api'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiCalendar, FiFileText, FiMapPin, FiUpload, FiCheck } from 'react-icons/fi'
import './CreateTrip.css'

function CreateTrip() {
  const navigate = useNavigate()
  const [trip, setTrip] = useState({ 
    trip_name: '', 
    start_date: '', 
    end_date: '', 
    description: '',
    cover_photo: null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setTrip({ ...trip, [name]: value })
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setTrip({ ...trip, cover_photo: file })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // In bypass mode, we just send standard JSON if multipart is not handled well by the backend yet
      const payload = {
        trip_name: trip.trip_name,
        start_date: trip.start_date,
        end_date: trip.end_date,
        description: trip.description,
        user_id: 1 // Default user
      }

      const res = await api.post('/trips/create', payload)
      navigate(`/builder/${res.data.tripId}`)
    } catch (error) {
      setError(error.response?.data?.message || error.message || 'Error creating trip. Please try again.')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.85)' }}></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel"
        style={{ position: 'relative', zIndex: 2, maxWidth: '800px', width: '100%', padding: '50px', border: '1px solid rgba(197, 160, 89, 0.2)' }}
      >
        <button 
          onClick={() => navigate('/dashboard')} 
          style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '30px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}
        >
          <FiArrowLeft size={18} style={{ marginRight: '8px' }} /> Back to Dashboard
        </button>

        <div style={{ marginBottom: '40px' }}>
          <h1 className="serif" style={{ fontSize: '3rem', marginBottom: '10px' }}>Start Your Adventure</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Plan your next curated luxury escape</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '12px', padding: '15px', marginBottom: '25px', color: '#ef4444', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Trip Name *</label>
            <input 
              type="text" 
              name="trip_name" 
              className="login-input" 
              placeholder="E.g. Summer in Europe, Winter Escape" 
              value={trip.trip_name}
              onChange={handleChange} 
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '15px', width: '100%', borderRadius: '10px' }}
              required 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Start Date *</label>
            <input 
              type="date" 
              name="start_date" 
              className="login-input" 
              value={trip.start_date}
              onChange={handleChange} 
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '15px', width: '100%', borderRadius: '10px' }}
              required 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>End Date *</label>
            <input 
              type="date" 
              name="end_date" 
              className="login-input" 
              value={trip.end_date}
              onChange={handleChange} 
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '15px', width: '100%', borderRadius: '10px' }}
              required 
            />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Trip Description</label>
            <textarea 
              name="description" 
              className="login-input" 
              placeholder="Describe your trip ideas, goals, or any notes..."
              value={trip.description}
              onChange={handleChange}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '15px', width: '100%', borderRadius: '10px', minHeight: '120px', resize: 'none' }}
            />
          </div>

          <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
            <button 
              type="submit"
              disabled={loading}
              className="luxury-button"
              style={{ padding: '15px 50px', fontSize: '1rem' }}
            >
              {loading ? 'Creating...' : 'Begin Planning'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
export default CreateTrip