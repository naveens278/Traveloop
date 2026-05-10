import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login/Login'
import Signup from './pages/Signup/Signup'
import Dashboard from './pages/Dashboard/Dashboard'
import CreateTrip from './pages/CreateTrip/CreateTrip'
import MyTrips from './pages/MyTrips/MyTrips'
import ItineraryBuilder from './pages/ItineraryBuilder/ItineraryBuilder'
import ItineraryView from './pages/ItineraryView/ItineraryView'
import Budget from './pages/Budget/Budget'
import PackingChecklist from './pages/PackingChecklist/PackingChecklist'
import TripNotes from './pages/TripNotes/TripNotes'
import SharedTrip from './pages/SharedTrip/SharedTrip'
import Profile from './pages/Profile/Profile'
import CitySearch from './pages/CitySearch/CitySearch'
import ActivitySearch from './pages/ActivitySearch/ActivitySearch'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/builder/:tripId" element={<ItineraryBuilder />} />
        <Route path="/itinerary/:tripId" element={<ItineraryView />} />
        <Route path="/budget/:tripId" element={<Budget />} />
        <Route path="/checklist/:tripId" element={<PackingChecklist />} />
        <Route path="/notes/:tripId" element={<TripNotes />} />
        <Route path="/shared/:tripId" element={<SharedTrip />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/search/city" element={<CitySearch />} />
        <Route path="/search/activity" element={<ActivitySearch />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
