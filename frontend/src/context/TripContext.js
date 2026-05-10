import React, { createContext, useState, useCallback } from 'react'

export const TripContext = createContext()

export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState([])
  const [currentTrip, setCurrentTrip] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const addTrip = useCallback((trip) => {
    setTrips(prev => [...prev, trip])
  }, [])

  const updateTrip = useCallback((tripId, updates) => {
    setTrips(prev => prev.map(trip => trip.id === tripId ? { ...trip, ...updates } : trip))
  }, [])

  const deleteTrip = useCallback((tripId) => {
    setTrips(prev => prev.filter(trip => trip.id !== tripId))
  }, [])

  const setCurrentTripData = useCallback((trip) => {
    setCurrentTrip(trip)
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  const value = {
    trips,
    currentTrip,
    loading,
    error,
    setTrips,
    addTrip,
    updateTrip,
    deleteTrip,
    setCurrentTripData,
    setLoading,
    setError,
    clearError
  }

  return (
    <TripContext.Provider value={value}>
      {children}
    </TripContext.Provider>
  )
}
