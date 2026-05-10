import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiDollarSign, FiPieChart, FiTrash2, FiPlus } from 'react-icons/fi'

function Budget() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [budgets, setBudgets] = useState([])
  const [newBudget, setNewBudget] = useState({ category: 'Accommodation', item_name: '', amount: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchBudgets()
  }, [tripId])

  const fetchBudgets = async () => {
    try {
      const res = await api.get(`/budgets/${tripId}`)
      setBudgets(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await api.post('/budgets', { ...newBudget, trip_id: tripId })
      fetchBudgets()
      setNewBudget({ category: 'Accommodation', item_name: '', amount: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    await api.delete(`/budgets/${id}`)
    fetchBudgets()
  }

  const total = budgets.reduce((acc, curr) => acc + parseFloat(curr.amount || 0), 0)

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.92)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        <button onClick={() => navigate(`/itinerary/${tripId}`)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '30px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>
          <FiArrowLeft size={20} style={{ marginRight: '8px' }} /> Back to Itinerary
        </button>

        <h1 className="serif" style={{ fontSize: '3rem', marginBottom: '40px' }}>Budget Snapshot</h1>
        
        <div className="glass-panel" style={{ padding: '40px', marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(197, 160, 89, 0.2)' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>Total Investment</p>
            <h1 className="serif" style={{ fontSize: '4rem', color: 'var(--accent-gold)', margin: '10px 0' }}>Rs. {total.toLocaleString()}</h1>
          </div>
          <FiPieChart size={80} color="var(--accent-gold)" style={{ opacity: 0.3 }} />
        </div>

        <div className="glass-panel" style={{ padding: '30px', marginBottom: '40px' }}>
          <h3 className="serif" style={{ marginBottom: '20px' }}>Add Expenditure</h3>
          <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '15px', alignItems: 'end' }}>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Category</label>
              <select 
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', padding: '12px', borderRadius: '8px', width: '100%' }}
                value={newBudget.category} 
                onChange={e => setNewBudget({...newBudget, category: e.target.value})}
              >
                <option value="Accommodation">Accommodation</option>
                <option value="Transport">Transport</option>
                <option value="Dining">Dining</option>
                <option value="Activities">Activities</option>
                <option value="Shopping">Shopping</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Item Name</label>
              <input 
                placeholder="E.g. Ritz Carlton" 
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', padding: '12px', borderRadius: '8px', width: '100%' }}
                value={newBudget.item_name} 
                onChange={e => setNewBudget({...newBudget, item_name: e.target.value})} 
                required 
              />
            </div>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Amount (Rs.)</label>
              <input 
                type="number" 
                placeholder="0.00"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', padding: '12px', borderRadius: '8px', width: '100%' }}
                value={newBudget.amount} 
                onChange={e => setNewBudget({...newBudget, amount: e.target.value})} 
                required 
              />
            </div>
            <button type="submit" className="luxury-button" style={{ height: '45px', padding: '0 25px' }}><FiPlus /></button>
          </form>
        </div>

        <div className="glass-panel" style={{ padding: '0' }}>
          {budgets.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No items tracked yet.</div>
          ) : (
            budgets.map((b, idx) => (
              <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '25px 30px', borderBottom: idx === budgets.length - 1 ? 'none' : '1px solid var(--glass-border)', background: idx % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent' }}>
                <div>
                  <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-gold)', display: 'block', marginBottom: '5px' }}>{b.category}</span>
                  <h4 style={{ fontSize: '1.1rem' }}>{b.item_name}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>Rs. {parseFloat(b.amount).toLocaleString()}</span>
                  <button onClick={() => handleDelete(b.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><FiTrash2 /></button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Budget
