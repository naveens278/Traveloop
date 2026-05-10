import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSearch, FiArrowLeft, FiMapPin, FiTrendingUp, FiDollarSign } from 'react-icons/fi'

function CitySearch() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('city') || '')
  
  const allCities = [
    { name: 'Paris', country: 'France', costIndex: 'High', popularity: 98, image: '🗼' },
    { name: 'London', country: 'UK', costIndex: 'High', popularity: 96, image: '🎡' },
    { name: 'Tokyo', country: 'Japan', costIndex: 'Medium', popularity: 95, image: '🗾' },
    { name: 'New York', country: 'USA', costIndex: 'High', popularity: 97, image: '🏙️' },
    { name: 'Dubai', country: 'UAE', costIndex: 'High', popularity: 92, image: '🏜️' },
    { name: 'Singapore', country: 'Singapore', costIndex: 'High', popularity: 88, image: '🌃' },
    { name: 'Rome', country: 'Italy', costIndex: 'Medium', popularity: 94, image: '🏛️' },
    { name: 'Barcelona', country: 'Spain', costIndex: 'Medium', popularity: 91, image: '🏖️' },
    { name: 'Amsterdam', country: 'Netherlands', costIndex: 'Medium', popularity: 87, image: '🚲' },
    { name: 'Bali', country: 'Indonesia', costIndex: 'Low', popularity: 90, image: '🏝️' }
  ]

  const filteredCities = allCities.filter(city => 
    city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    city.country.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.94)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '30px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>
          <FiArrowLeft size={18} style={{ marginRight: '8px' }} /> Return
        </button>

        <div style={{ marginBottom: '60px' }}>
          <h1 className="serif" style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Discover Cities</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Find the perfect destination for your next luxury adventure</p>
        </div>
        
        <div className="glass-panel" style={{ padding: '10px 30px', marginBottom: '50px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <FiSearch size={24} color="var(--accent-gold)" />
          <input 
            type="text" 
            placeholder="Search for a city or country..." 
            style={{ flex: 1, background: 'none', border: 'none', color: '#fff', padding: '15px 0', fontSize: '1.2rem', outline: 'none' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredCities.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
            <p>No cities found matching your search.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
            {filteredCities.map((city, idx) => (
              <motion.div 
                key={city.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ translateY: -10 }}
                onClick={() => navigate(`/search/activity?city=${city.name}`)}
                className="glass-panel"
                style={{ 
                  padding: '40px 30px', 
                  textAlign: 'center', 
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '25px' }}>{city.image}</div>
                <h3 className="serif" style={{ fontSize: '1.8rem', marginBottom: '10px' }}>{city.name}</h3>
                <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '2px', marginBottom: '25px' }}>{city.country}</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '30px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiDollarSign color="var(--accent-gold)" />
                    {city.costIndex}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiTrendingUp color="var(--accent-gold)" />
                    {city.popularity}%
                  </div>
                </div>
                
                <button className="luxury-button" style={{ width: '100%', fontSize: '0.8rem' }}>Explore Escape</button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CitySearch
