import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiCheckSquare, FiSquare, FiPlus, FiTrash2 } from 'react-icons/fi'

function PackingChecklist() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState('')

  useEffect(() => {
    fetchItems()
  }, [tripId])

  const fetchItems = async () => {
    try {
      const res = await api.get(`/checklists/${tripId}`)
      setItems(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await api.post('/checklists', { trip_id: tripId, item_name: newItem, category: 'General' })
      fetchItems()
      setNewItem('')
    } catch (err) {
      console.error(err)
    }
  }

  const toggleItem = async (id, isPacked) => {
    try {
      await api.put(`/checklists/${id}`, { packed: !isPacked })
      fetchItems()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    await api.delete(`/checklists/${id}`)
    fetchItems()
  }

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.92)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <button onClick={() => navigate(`/itinerary/${tripId}`)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '30px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>
          <FiArrowLeft size={20} style={{ marginRight: '8px' }} /> Back to Itinerary
        </button>

        <h1 className="serif" style={{ fontSize: '3rem', marginBottom: '40px' }}>Packing Checklist</h1>
        
        <div className="glass-panel" style={{ padding: '30px', marginBottom: '40px' }}>
          <form onSubmit={handleAdd} style={{ display: 'flex', gap: '15px' }}>
            <input 
              type="text" 
              placeholder="Add essential item..." 
              style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', padding: '15px', borderRadius: '10px' }}
              value={newItem} 
              onChange={e => setNewItem(e.target.value)} 
              required 
            />
            <button type="submit" className="luxury-button" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiPlus /> Add
            </button>
          </form>
        </div>

        <div className="glass-panel" style={{ padding: '0' }}>
          {items.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Your checklist is waiting to be filled.</div>
          ) : (
            items.map((item, idx) => (
              <div 
                key={item.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '20px', 
                  padding: '20px 30px', 
                  borderBottom: idx === items.length - 1 ? 'none' : '1px solid var(--glass-border)',
                  cursor: 'pointer',
                  background: item.packed ? 'rgba(255,255,255,0.01)' : 'transparent',
                  transition: 'all 0.3s'
                }}
              >
                <div onClick={() => toggleItem(item.id, item.is_packed)}>
                  {item.is_packed ? <FiCheckSquare size={24} color="var(--accent-gold)" /> : <FiSquare size={24} color="var(--text-muted)" />}
                </div>
                <span 
                  onClick={() => toggleItem(item.id, item.is_packed)}
                  style={{ 
                    flex: 1, 
                    fontSize: '1.1rem', 
                    textDecoration: item.is_packed ? 'line-through' : 'none',
                    color: item.is_packed ? 'var(--text-muted)' : '#fff'
                  }}
                >
                  {item.item_name}
                </span>
                <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', opacity: 0.5 }}>
                  <FiTrash2 />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default PackingChecklist
