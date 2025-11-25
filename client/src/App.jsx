import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, BookOpen, LayoutGrid } from 'lucide-react';
import RoomList from './components/RoomList';
import MyBookings from './components/MyBookings';
import BookingModal from './components/BookingModal';

const Nav = () => {
  const location = useLocation();
  
  return (
    <nav className="nav glass-panel" style={{ margin: '0 0 2rem 0', borderRadius: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginRight: 'auto' }}>
        <Calendar className="text-primary" size={24} />
        <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>Scheduler</span>
      </div>
      
      <Link 
        to="/" 
        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <LayoutGrid size={18} />
          Find Room
        </div>
      </Link>
      <Link 
        to="/bookings" 
        className={`nav-link ${location.pathname === '/bookings' ? 'active' : ''}`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen size={18} />
          My Bookings
        </div>
      </Link>
    </nav>
  );
};

function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [currentFilters, setCurrentFilters] = useState(null);

  const handleBook = (room, filters) => {
    setSelectedRoom(room);
    setCurrentFilters(filters);
  };

  return (
    <BrowserRouter>
      <div className="container">
        <Nav />

        <AnimatePresence mode="wait">
          <Routes>
            <Route 
              path="/" 
              element={<RoomList onBook={handleBook} />} 
            />
            <Route 
              path="/bookings" 
              element={<MyBookings />} 
            />
          </Routes>
        </AnimatePresence>

        <AnimatePresence>
          {selectedRoom && (
            <BookingModal 
              room={selectedRoom} 
              filters={currentFilters} 
              onClose={() => setSelectedRoom(null)}
              onSuccess={() => {
                // You might want to trigger a refresh here or show a toast
                setSelectedRoom(null);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}

export default App;
