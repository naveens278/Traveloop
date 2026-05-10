import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiShare2, FiCopy, FiCheck } from 'react-icons/fi'
import { useState } from 'react'

function SharedTrip() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const shareUrl = `http://traveloop.app/view/${tripId}`

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.95)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '700px', margin: '0 auto', width: '100%', textAlign: 'center', paddingTop: '100px' }}>
        <button onClick={() => navigate(`/itinerary/${tripId}`)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '50px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px', marginLeft: 'auto', marginRight: 'auto' }}>
          <FiArrowLeft size={18} style={{ marginRight: '8px' }} /> Return to Itinerary
        </button>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-panel"
          style={{ padding: '60px 40px' }}
        >
          <div style={{ background: 'rgba(197, 160, 89, 0.1)', width: '100px', height: '100px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 30px' }}>
            <FiShare2 size={40} color="var(--accent-gold)" />
          </div>
          
          <h1 className="serif" style={{ fontSize: '3rem', marginBottom: '15px' }}>Share the Experience</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '50px', lineHeight: '1.6' }}>
            Grant others access to view your curated luxury itinerary. A world of discovery, shared.
          </p>

          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '10px', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '15px', paddingLeft: '30px' }}>
            <span style={{ flex: 1, color: 'rgba(255,255,255,0.5)', textAlign: 'left', fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{shareUrl}</span>
            <button 
              onClick={handleCopy}
              className="luxury-button" 
              style={{ padding: '12px 30px', fontSize: '0.8rem', borderRadius: '40px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy Link</>}
            </button>
          </div>
          
          <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
            <button style={{ background: 'none', border: '1px solid var(--glass-border)', color: '#fff', padding: '10px 20px', borderRadius: '20px', fontSize: '0.8rem', cursor: 'pointer' }}>WhatsApp</button>
            <button style={{ background: 'none', border: '1px solid var(--glass-border)', color: '#fff', padding: '10px 20px', borderRadius: '20px', fontSize: '0.8rem', cursor: 'pointer' }}>Email</button>
            <button style={{ background: 'none', border: '1px solid var(--glass-border)', color: '#fff', padding: '10px 20px', borderRadius: '20px', fontSize: '0.8rem', cursor: 'pointer' }}>Instagram</button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SharedTrip
