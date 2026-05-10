import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../services/api'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiEdit3, FiTrash2, FiClock } from 'react-icons/fi'

function TripNotes() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')

  useEffect(() => {
    fetchNotes()
  }, [tripId])

  const fetchNotes = async () => {
    try {
      const res = await api.get(`/notes/${tripId}`)
      setNotes(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await api.post('/notes', { trip_id: tripId, note_text: newNote })
      fetchNotes()
      setNewNote('')
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    await api.delete(`/notes/${id}`)
    fetchNotes()
  }

  return (
    <div className="dashboard-container" style={{ backgroundImage: `url('/images/map.jpg')`, padding: '40px' }}>
      <div className="dashboard-overlay" style={{ background: 'rgba(10,10,12,0.92)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        <button onClick={() => navigate(`/itinerary/${tripId}`)} style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '30px', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>
          <FiArrowLeft size={20} style={{ marginRight: '8px' }} /> Back to Itinerary
        </button>

        <h1 className="serif" style={{ fontSize: '3rem', marginBottom: '40px' }}>Trip Journal</h1>
        
        <div className="glass-panel" style={{ padding: '30px', marginBottom: '50px' }}>
          <h3 className="serif" style={{ marginBottom: '20px' }}>Capture a Memory</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <textarea 
              rows="4" 
              placeholder="Jot down notes, reflections, or important details..." 
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: '#fff', padding: '20px', borderRadius: '12px', width: '100%', resize: 'none', fontSize: '1rem', lineHeight: '1.6' }}
              value={newNote} 
              onChange={e => setNewNote(e.target.value)} 
              required 
            />
            <button type="submit" className="luxury-button" style={{ alignSelf: 'flex-end', padding: '12px 40px' }}>Save Entry</button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {notes.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No entries in your journal yet.</div>
          ) : (
            notes.map((note, idx) => (
              <motion.div 
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel"
                style={{ padding: '35px', position: 'relative', borderLeft: '4px solid var(--accent-gold)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-gold)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    <FiClock /> {new Date(note.created_at).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <button onClick={() => handleDelete(note.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', opacity: 0.5 }}>
                    <FiTrash2 />
                  </button>
                </div>
                <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8', fontSize: '1.1rem', color: 'rgba(255,255,255,0.9)' }}>{note.note_text}</p>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default TripNotes
