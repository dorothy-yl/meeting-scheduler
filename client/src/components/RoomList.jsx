import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Monitor, Search, Calendar, Clock, MapPin } from 'lucide-react';

const RoomList = ({ onBook }) => {
  const [rooms, setRooms] = useState([]);
  const [filters, setFilters] = useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '10:00',
    capacity: '',
    equipment: ''
  });

  const fetchRooms = async () => {
    try {
      const params = new URLSearchParams(filters);
      const res = await axios.get(`http://localhost:5000/api/rooms?${params}`);
      setRooms(res.data);
    } catch (err) {
      console.error('Error fetching rooms:', err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [filters]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Search className="text-primary" />
          <h2 style={{ margin: 0 }}>Find a Room</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="form-group">
            <label className="form-label">Date</label>
            <div style={{ position: 'relative' }}>
              <Calendar size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
              <input 
                type="date" 
                name="date" 
                className="glass-input" 
                style={{ paddingLeft: '3rem' }}
                value={filters.date} 
                onChange={handleChange} 
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Start Time</label>
            <div style={{ position: 'relative' }}>
              <Clock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
              <input 
                type="time" 
                name="startTime" 
                className="glass-input" 
                style={{ paddingLeft: '3rem' }}
                value={filters.startTime} 
                onChange={handleChange} 
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">End Time</label>
            <div style={{ position: 'relative' }}>
              <Clock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
              <input 
                type="time" 
                name="endTime" 
                className="glass-input" 
                style={{ paddingLeft: '3rem' }}
                value={filters.endTime} 
                onChange={handleChange} 
              />
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6" style={{ marginTop: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Min Capacity</label>
            <div style={{ position: 'relative' }}>
              <Users size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
              <input 
                type="number" 
                name="capacity" 
                className="glass-input" 
                style={{ paddingLeft: '3rem' }}
                value={filters.capacity} 
                onChange={handleChange} 
                placeholder="e.g. 5"
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Equipment</label>
            <div style={{ position: 'relative' }}>
              <Monitor size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
              <input 
                type="text" 
                name="equipment" 
                className="glass-input" 
                style={{ paddingLeft: '3rem' }}
                value={filters.equipment} 
                onChange={handleChange} 
                placeholder="e.g. Projector"
              />
            </div>
          </div>
        </div>
      </div>

      <motion.div 
        className="grid md:grid-cols-2"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {rooms.map(room => (
          <motion.div key={room.id} variants={item} className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{room.name}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={16} />
                    <span>{room.location || 'Unknown Location'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={16} />
                    <span>{room.capacity} people</span>
                  </div>
                </div>
              </div>
              <span className={`badge ${room.status === 'available' ? 'badge-available' : 'badge-occupied'}`}>
                {room.status === 'available' ? 'Available' : 'Occupied'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              {room.equipment.map(eq => (
                <span key={eq} className="badge badge-equipment">
                  <Monitor size={12} style={{ marginRight: '4px' }} />
                  {eq}
                </span>
              ))}
            </div>
            
            {room.status === 'available' && (
              <button 
                className="glass-button" 
                style={{ width: '100%', justifyContent: 'center', background: 'var(--primary)' }}
                onClick={() => onBook(room, filters)}
              >
                Book Now
              </button>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default RoomList;
