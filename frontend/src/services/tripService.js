import api from './api'

const tripService = {
  // Trip operations
  getAllTrips: async () => {
    try {
      const response = await api.get('/trips')
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  getTripById: async (tripId) => {
    try {
      const response = await api.get(`/trips/${tripId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  createTrip: async (tripData) => {
    try {
      const response = await api.post('/trips/create', tripData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  updateTrip: async (tripId, tripData) => {
    try {
      const response = await api.put(`/trips/${tripId}`, tripData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  deleteTrip: async (tripId) => {
    try {
      const response = await api.delete(`/trips/${tripId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  // Destination operations
  getDestinations: async (tripId) => {
    try {
      const response = await api.get(`/destinations/${tripId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  addDestination: async (destinationData) => {
    try {
      const response = await api.post('/destinations', destinationData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  updateDestination: async (destId, destinationData) => {
    try {
      const response = await api.put(`/destinations/${destId}`, destinationData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  deleteDestination: async (destId) => {
    try {
      const response = await api.delete(`/destinations/${destId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  // Activity operations
  getActivities: async (destinationId) => {
    try {
      const response = await api.get(`/activities/${destinationId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  searchActivities: async (query, filters = {}) => {
    try {
      const response = await api.get('/activities/search', { params: { q: query, ...filters } })
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  addActivity: async (activityData) => {
    try {
      const response = await api.post('/activities', activityData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  deleteActivity: async (activityId) => {
    try {
      const response = await api.delete(`/activities/${activityId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  // Budget operations
  getBudgets: async (tripId) => {
    try {
      const response = await api.get(`/budgets/${tripId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  addBudget: async (budgetData) => {
    try {
      const response = await api.post('/budgets', budgetData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  updateBudget: async (budgetId, budgetData) => {
    try {
      const response = await api.put(`/budgets/${budgetId}`, budgetData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  deleteBudget: async (budgetId) => {
    try {
      const response = await api.delete(`/budgets/${budgetId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  // Checklist operations
  getChecklists: async (tripId) => {
    try {
      const response = await api.get(`/checklists/${tripId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  addChecklistItem: async (checklistData) => {
    try {
      const response = await api.post('/checklists', checklistData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  updateChecklistItem: async (itemId, checklistData) => {
    try {
      const response = await api.put(`/checklists/${itemId}`, checklistData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  deleteChecklistItem: async (itemId) => {
    try {
      const response = await api.delete(`/checklists/${itemId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  // Notes operations
  getNotes: async (tripId) => {
    try {
      const response = await api.get(`/notes/${tripId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  addNote: async (noteData) => {
    try {
      const response = await api.post('/notes', noteData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  updateNote: async (noteId, noteData) => {
    try {
      const response = await api.put(`/notes/${noteId}`, noteData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  deleteNote: async (noteId) => {
    try {
      const response = await api.delete(`/notes/${noteId}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }
}

export default tripService
