import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSearch, FiArrowLeft, FiCamera, FiCoffee, FiMapPin, FiDollarSign, FiClock, FiPlus, FiUmbrella, FiMusic } from 'react-icons/fi'

function ActivitySearch() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  
  const activities = [
    { id: 1, name: 'Private Louvre Tour', type: 'Culture', duration: '4 hours', cost: 'Rs. 12,500', icon: FiCamera, color: 'var(--accent-gold)' },
    { id: 2, name: 'Michelin Star Dining', type: 'Culinary', duration: '3 hours', cost: 'Rs. 25,000', icon: FiCoffee, color: 'var(--accent-gold)' },
    { id: 3, name: 'Alps Helicopter Tour', type: 'Adventure', duration: '2 hours', cost: 'Rs. 85,000', icon: FiMapPin, color: 'var(--accent-gold)' },
    { id: 4, name: 'Private Yacht Charter', type: 'Relaxation', duration: '8 hours', cost: 'Rs. 1,50,000', icon: FiUmbrella, color: 'var(--accent-gold)' },
    { id: 5, name: 'Opera House VIP Box', type: 'Culture', duration: '3 hours', cost: 'Rs. 45,000', icon: FiMusic, color: 'var(--accent-gold)' },
    { id: 6, name: 'Vintage Car Road Trip', type: 'Adventure', duration: '6 hours', cost: 'Rs. 35,000', icon: FiMapPin, color: 'var(--accent-gold)' }
  ]

  const types = ['all', ...new Set(activities.map(a => a.type))]
  const filteredActivities = activities.filter(act => 
    (filter === 'all' || act.type === filter) && 
    act.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.94)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '30px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>
          <FiArrowLeft size={18} style={{ marginRight: '8px' }} /> Back
        </button>

        <div style={{ marginBottom: '60px' }}>
          <h1 className="serif" style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Curated Experiences</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Exquisite activities handpicked for the discerning traveller</p>
        </div>
        
        <div className="glass-panel" style={{ padding: '10px 30px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <FiSearch size={24} color="var(--accent-gold)" />
          <input 
            type="text" 
            placeholder="Search activities..." 
            style={{ flex: 1, background: 'none', border: 'none', color: '#fff', padding: '15px 0', fontSize: '1.2rem', outline: 'none' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '50px', flexWrap: 'wrap' }}>
          {types.map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                padding: '8px 25px',
                borderRadius: '30px',
                border: '1px solid',
                borderColor: filter === type ? 'var(--accent-gold)' : 'var(--glass-border)',
                background: filter === type ? 'var(--accent-gold)' : 'transparent',
                color: filter === type ? '#000' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                transition: 'all 0.3s'
              }}
            >
              {type}
            </button>
          ))}
        </div>

        {filteredActivities.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
            <p>No experiences found matching your search.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
            {filteredActivities.map((activity, idx) => {
              const IconComponent = activity.icon
              return (
                <motion.div 
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ translateY: -10 }}
                  className="glass-panel"
                  style={{ 
                    padding: '35px', 
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px' }}>
                    <div style={{ background: 'rgba(197, 160, 89, 0.1)', padding: '15px', borderRadius: '12px' }}>
                      <IconComponent size={28} color="var(--accent-gold)" />
                    </div>
                    <div>
                      <h3 className="serif" style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{activity.name}</h3>
                      <p style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '1px' }}>{activity.type}</p>
                    </div>
                  </div>
                  
                  <p style={{ flex: 1, color: 'var(--text-muted)', marginBottom: '30px', fontSize: '0.95rem', lineHeight: '1.6' }}>A uniquely tailored luxury experience designed for unforgettable memories.</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', fontSize: '0.9rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FiClock size={16} /> {activity.duration}</span>
                    <span style={{ fontWeight: '600', color: '#fff' }}>{activity.cost}</span>
                  </div>
                  
                  <button className="luxury-button" style={{ width: '100%', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <FiPlus size={18} /> Add to Itinerary
                  </button>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default ActivitySearch
