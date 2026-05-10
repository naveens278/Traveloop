import { useState, useEffect } from 'react'
import api from '../../services/api'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi'

function Login() {
  console.log('Login component rendering...');
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Removed auto-redirect to allow viewing the new luxury login design

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleStandardSubmit = (e) => {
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
        <div className="login-header" style={{ marginBottom: '50px' }}>
          <h1 className="serif" style={{ fontSize: '3.5rem', letterSpacing: '4px', marginBottom: '10px', color: 'var(--accent-gold)' }}>Traveloop</h1>
          <p style={{ textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>The Art of Personalized Travel</p>
        </div>

        <form onSubmit={handleStandardSubmit} className="login-form">
          <div className="input-group" style={{ marginBottom: '25px' }}>
            <FiMail className="input-icon" style={{ color: 'var(--accent-gold)' }} />
            <input
              type="email"
              name="email"
              className="login-input"
              placeholder="YOUR EMAIL"
              style={{ background: 'rgba(255,255,255,0.03)', letterSpacing: '2px', fontSize: '0.8rem' }}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group" style={{ marginBottom: '35px' }}>
            <FiLock className="input-icon" style={{ color: 'var(--accent-gold)' }} />
            <input
              type="password"
              name="password"
              className="login-input"
              placeholder="PASSWORD"
              style={{ background: 'rgba(255,255,255,0.03)', letterSpacing: '2px', fontSize: '0.8rem' }}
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
            Enter Traveloop <FiArrowRight />
          </motion.button>
        </form>

        <div className="divider" style={{ margin: '30px 0' }}>
          <div className="line"></div>
          <span style={{ fontSize: '0.7rem', letterSpacing: '2px' }}>EXCLUSIVITY AWAITS</span>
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
          Continue with Google
        </motion.button>

        <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.8rem', letterSpacing: '1px', color: 'rgba(255,255,255,0.5)' }}>
          NEW TO TRAVELOOP? <Link to="/signup" style={{ color: 'var(--accent-gold)', textDecoration: 'none', marginLeft: '5px', fontWeight: '600' }}>SIGN UP</Link>
        </div>
      </motion.div>
    </div>
  )
}

export default Login