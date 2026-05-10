import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowLeft, FiPlus, FiMapPin, FiCalendar, FiTrash2, FiClock, FiPlusCircle, FiChevronRight, FiEdit3 } from 'react-icons/fi'
import './ItineraryBuilder.css'

function ItineraryBuilder() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [destinations, setDestinations] = useState([])
  const [activities, setActivities] = useState([])
  const [selectedDestId, setSelectedDestId] = useState(null)
  const [showAddDest, setShowAddDest] = useState(false)
  const [showAddActivity, setShowAddActivity] = useState(false)
  const [newDest, setNewDest] = useState({ city_name: '', country: '', arrival_date: '', departure_date: '' })
  const [newActivity, setNewActivity] = useState({ activity_name: '', category: 'Sightseeing', cost: 0, duration: '2 hours', activity_date: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchTripAndDestinations()
  }, [tripId])

  useEffect(() => {
    if (selectedDestId) {
      fetchActivities(selectedDestId)
    }
  }, [selectedDestId])

  const fetchTripAndDestinations = async () => {
    try {
      setLoading(true)
      const tripRes = await api.get(`/trips/${tripId}`)
      setTrip(tripRes.data)
      
      const destRes = await api.get(`/destinations/${tripId}`)
      const dests = destRes.data || []
      setDestinations(dests)
      if (dests.length > 0 && !selectedDestId) {
        setSelectedDestId(dests[0].id)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchActivities = async (destId) => {
    try {
      const res = await api.get(`/activities/${destId}`)
      setActivities(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddDestination = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post('/destinations', { 
        ...newDest, 
        trip_id: tripId, 
        order_number: destinations.length + 1 
      })
      fetchTripAndDestinations()
      setShowAddDest(false)
      setNewDest({ city_name: '', country: '', arrival_date: '', departure_date: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddActivity = async (e) => {
    e.preventDefault()
    try {
      await api.post('/activities', { 
        ...newActivity, 
        destination_id: selectedDestId 
      })
      fetchActivities(selectedDestId)
      setShowAddActivity(false)
      setNewActivity({ activity_name: '', category: 'Sightseeing', cost: 0, duration: '2 hours', activity_date: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const handleDeleteDest = async (id) => {
    if (window.confirm('Remove this stop?')) {
      await api.delete(`/destinations/${id}`)
      fetchTripAndDestinations()
    }
  }

  const handleDeleteActivity = async (id) => {
    await api.delete(`/activities/${id}`)
    fetchActivities(selectedDestId)
  }

  if (loading && !trip) return <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')` }}><div className="dashboard-overlay"></div><div style={{ zIndex: 10, color: '#fff', textAlign: 'center', width: '100%', marginTop: '100px' }}>Loading your luxury itinerary...</div></div>

  const selectedDest = destinations.find(d => d.id === selectedDestId)

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')` }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.92)' }}></div>
      
      <div className="builder-layout">
        {/* Sidebar: Destinations Timeline */}
        <div className="builder-sidebar glass-panel">
          <div className="sidebar-header">
            <button onClick={() => navigate('/dashboard')} className="back-btn"><FiArrowLeft /> Dashboard</button>
            <h2 className="serif">Your Route</h2>
          </div>

          <div className="destination-list">
            {destinations.map((dest, idx) => (
              <div 
                key={dest.id} 
                className={`dest-item ${selectedDestId === dest.id ? 'active' : ''}`}
                onClick={() => setSelectedDestId(dest.id)}
              >
                <div className="dest-dot"></div>
                <div className="dest-info">
                  <h4>{dest.city_name}</h4>
                  <p>{new Date(dest.arrival_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</p>
                </div>
                <FiChevronRight className="arrow" />
              </div>
            ))}
            
            <button className="add-dest-btn" onClick={() => setShowAddDest(true)}>
              <FiPlusCircle /> Add Destination
            </button>
          </div>

          <div className="sidebar-footer">
            <button className="luxury-button" onClick={() => navigate(`/itinerary/${tripId}`)} style={{ width: '100%' }}>View Full Plan</button>
          </div>
        </div>

        {/* Main Content: Destination Details & Activities */}
        <div className="builder-main">
          {selectedDest ? (
            <motion.div 
              key={selectedDestId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="dest-details"
            >
              <div className="details-header">
                <div>
                  <h1 className="serif">{selectedDest.city_name}, {selectedDest.country}</h1>
                  <p className="date-range">
                    <FiCalendar /> {new Date(selectedDest.arrival_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} - {new Date(selectedDest.departure_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                  </p>
                </div>
                <div className="header-actions">
                  <button className="icon-btn-delete" onClick={() => handleDeleteDest(selectedDest.id)}><FiTrash2 /></button>
                </div>
              </div>

              <div className="activities-section glass-panel">
                <div className="section-header">
                  <h3>Daily Activities</h3>
                  <button className="add-act-btn" onClick={() => setShowAddActivity(true)}>+ Add Activity</button>
                </div>

                <div className="activities-list">
                  {activities.length === 0 ? (
                    <div className="empty-state">No activities planned for this stop yet.</div>
                  ) : (
                    activities.map((act) => (
                      <div key={act.id} className="activity-card">
                        <div className="act-time">
                          <FiClock /> {act.duration}
                        </div>
                        <div className="act-content">
                          <h4>{act.activity_name}</h4>
                          <p>{act.category}</p>
                        </div>
                        <div className="act-price">
                          {act.cost > 0 ? `Rs. ${act.cost}` : 'Free'}
                        </div>
                        <button className="delete-act" onClick={() => handleDeleteActivity(act.id)}><FiTrash2 /></button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="empty-selection">
              <h2 className="serif">Start building your dream route</h2>
              <p>Add your first destination on the left to begin curating your journey.</p>
              <button className="luxury-button" onClick={() => setShowAddDest(true)}>Add First Stop</button>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showAddDest && (
          <div className="modal-overlay">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-panel modal-content">
              <h2 className="serif">Add New Destination</h2>
              <form onSubmit={handleAddDestination}>
                <div className="form-grid">
                  <input placeholder="City" value={newDest.city_name} onChange={e => setNewDest({...newDest, city_name: e.target.value})} required />
                  <input placeholder="Country" value={newDest.country} onChange={e => setNewDest({...newDest, country: e.target.value})} required />
                  <div className="input-group">
                    <label>Arrival</label>
                    <input type="date" value={newDest.arrival_date} onChange={e => setNewDest({...newDest, arrival_date: e.target.value})} required />
                  </div>
                  <div className="input-group">
                    <label>Departure</label>
                    <input type="date" value={newDest.departure_date} onChange={e => setNewDest({...newDest, departure_date: e.target.value})} required />
                  </div>
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowAddDest(false)} className="btn-cancel">Cancel</button>
                  <button type="submit" className="luxury-button">Add Stop</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {showAddActivity && (
          <div className="modal-overlay">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-panel modal-content">
              <h2 className="serif">Add Activity</h2>
              <form onSubmit={handleAddActivity}>
                <div className="form-grid">
                  <input placeholder="Activity Name" value={newActivity.activity_name} onChange={e => setNewActivity({...newActivity, activity_name: e.target.value})} required />
                  <select value={newActivity.category} onChange={e => setNewActivity({...newActivity, category: e.target.value})}>
                    <option>Sightseeing</option>
                    <option>Dining</option>
                    <option>Relaxation</option>
                    <option>Adventure</option>
                    <option>Shopping</option>
                  </select>
                  <input placeholder="Duration (e.g. 2 hrs)" value={newActivity.duration} onChange={e => setNewActivity({...newActivity, duration: e.target.value})} />
                  <input type="number" placeholder="Estimated Cost" value={newActivity.cost} onChange={e => setNewActivity({...newActivity, cost: e.target.value})} />
                  <div className="input-group" style={{ gridColumn: 'span 2' }}>
                    <label>Date</label>
                    <input type="date" value={newActivity.activity_date} onChange={e => setNewActivity({...newActivity, activity_date: e.target.value})} />
                  </div>
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowAddActivity(false)} className="btn-cancel">Cancel</button>
                  <button type="submit" className="luxury-button">Add Activity</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ItineraryBuilder
