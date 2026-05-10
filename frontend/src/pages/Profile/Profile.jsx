import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiUser, FiSettings, FiLogOut, FiGlobe, FiShield, FiBell } from 'react-icons/fi'

function Profile() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.92)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '40px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>
          <FiArrowLeft size={20} style={{ marginRight: '8px' }} /> Dashboard
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '40px', marginBottom: '60px' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-gold), #8c6e3d)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 0 30px var(--accent-gold-glow)' }}>
            <FiUser size={50} color="#000" />
          </div>
          <div>
            <h1 className="serif" style={{ fontSize: '3.5rem', marginBottom: '5px' }}>Mr. Traveller</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Elite Member • Since 2024</p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          {[
            { icon: <FiSettings />, label: 'Personal Information', desc: 'Manage your name, email and contact details' },
            { icon: <FiGlobe />, label: 'Travel Preferences', desc: 'Customize your luxury journey recommendations' },
            { icon: <FiShield />, label: 'Security & Privacy', desc: 'Secure your account and travel data' },
            { icon: <FiBell />, label: 'Notifications', desc: 'Set alerts for upcoming escapes' },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ background: 'rgba(255,255,255,0.03)' }}
              style={{ display: 'flex', alignItems: 'center', gap: '25px', padding: '25px 30px', cursor: 'pointer', borderBottom: idx === 3 ? 'none' : '1px solid var(--glass-border)', transition: 'all 0.3s' }}
            >
              <div style={{ color: 'var(--accent-gold)', fontSize: '1.4rem' }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{item.label}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
              <button style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: '#fff', padding: '8px 20px', borderRadius: '20px', fontSize: '0.8rem', cursor: 'pointer' }}>Manage</button>
            </motion.div>
          ))}
        </div>

        <div 
          onClick={handleLogout}
          className="glass-panel" 
          style={{ marginTop: '30px', padding: '25px 30px', display: 'flex', alignItems: 'center', gap: '25px', cursor: 'pointer', border: '1px solid rgba(239, 68, 68, 0.1)' }}
        >
          <div style={{ color: '#ef4444', fontSize: '1.4rem' }}><FiLogOut /></div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.1rem', color: '#ef4444' }}>Log Out</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>End your current session</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
