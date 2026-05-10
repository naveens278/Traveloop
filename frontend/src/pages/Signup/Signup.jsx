import { useState } from 'react'
import api from '../../services/api'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiLock, FiArrowRight } from 'react-icons/fi'

function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('token', 'dummy_token');
    navigate('/dashboard');
  }

  const handleGoogleLogin = () => {
    localStorage.setItem('token', 'dummy_token');
    navigate('/dashboard');
  };

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, justifyContent: 'center', alignItems: 'center' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.85)' }}></div>
      
      <motion.div 
        className="login-glass-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ padding: '60px 40px', border: '1px solid rgba(197, 160, 89, 0.2)' }}
      >
        <div className="login-header" style={{ marginBottom: '40px' }}>
          <h1 className="serif" style={{ fontSize: '3rem', letterSpacing: '3px', marginBottom: '10px', color: 'var(--accent-gold)' }}>Join Traveloop</h1>
          <p style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>Begin Your Curated Journey</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group" style={{ marginBottom: '20px' }}>
            <FiUser className="input-icon" style={{ color: 'var(--accent-gold)' }} />
            <input 
              type="text" 
              name="name" 
              className="login-input" 
              placeholder="FULL NAME" 
              style={{ background: 'rgba(255,255,255,0.03)', letterSpacing: '1.5px', fontSize: '0.8rem' }}
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="input-group" style={{ marginBottom: '20px' }}>
            <FiMail className="input-icon" style={{ color: 'var(--accent-gold)' }} />
            <input 
              type="email" 
              name="email" 
              className="login-input" 
              placeholder="EMAIL ADDRESS" 
              style={{ background: 'rgba(255,255,255,0.03)', letterSpacing: '1.5px', fontSize: '0.8rem' }}
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group" style={{ marginBottom: '30px' }}>
            <FiLock className="input-icon" style={{ color: 'var(--accent-gold)' }} />
            <input 
              type="password" 
              name="password" 
              className="login-input" 
              placeholder="CREATE PASSWORD" 
              style={{ background: 'rgba(255,255,255,0.03)', letterSpacing: '1.5px', fontSize: '0.8rem' }}
              onChange={handleChange} 
              required 
            />
          </div>
          
          <motion.button 
            type="submit" 
            className="luxury-button" 
            whileTap={{ scale: 0.98 }}
            style={{ width: '100%', padding: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          >
            Create Account <FiArrowRight />
          </motion.button>
        </form>

        <div className="divider" style={{ margin: '25px 0' }}>
          <div className="line"></div>
          <span style={{ fontSize: '0.65rem', letterSpacing: '2px' }}>DISCOVER MORE</span>
          <div className="line"></div>
        </div>

        <motion.button
          type="button"
          className="luxury-button"
          onClick={handleGoogleLogin}
          whileTap={{ scale: 0.98 }}
          style={{ width: '100%', padding: '15px', background: 'transparent', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontSize: '0.8rem' }}
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" style={{ width: '18px' }} />
          Sign up with Google
        </motion.button>

        <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '0.8rem', letterSpacing: '1px', color: 'rgba(255,255,255,0.5)' }}>
          ALREADY A MEMBER? <Link to="/" style={{ color: 'var(--accent-gold)', textDecoration: 'none', marginLeft: '5px', fontWeight: '600' }}>LOGIN</Link>
        </div>
      </motion.div>
    </div>
  )
}
export default Signup
