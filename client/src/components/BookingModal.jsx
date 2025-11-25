import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { X, Calendar, Clock, User, FileText } from 'lucide-react';

const BookingModal = ({ room, filters, initialData, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    userId: 'user123', // Hardcoded for demo
    reason: '',
    startTime: filters?.startTime || '',
    endTime: filters?.endTime || '',
    date: filters?.date || ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        userId: initialData.userId,
        reason: initialData.reason,
        startTime: initialData.startTime,
        endTime: initialData.endTime,
        date: initialData.date
      });
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        roomId: room.id,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        userId: formData.userId,
        reason: formData.reason
      };

      if (initialData) {
        await axios.put(`http://localhost:5000/api/bookings/${initialData.id}`, payload);
      } else {
        await axios.post('http://localhost:5000/api/bookings', payload);
      }
      
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Booking failed');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div 
        className="glass-panel" 
        style={{ width: '100%', maxWidth: '500px', padding: '2rem', background: 'rgba(30, 41, 59, 0.95)' }}
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ margin: 0 }}>{initialData ? 'Edit Booking' : `Book ${room.name}`}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.5)', color: '#fda4af', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 mb-4">
             <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Date</label>
              <div style={{ position: 'relative' }}>
                <Calendar size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
                <input 
                  type="date" 
                  className="glass-input" 
                  style={{ paddingLeft: '3rem' }}
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>
            </div>
             <div className="form-group" style={{ marginBottom: 0 }}>
               {/* Spacer or other field */}
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Start Time</label>
              <div style={{ position: 'relative' }}>
                <Clock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
                <input 
                  type="time" 
                  className="glass-input" 
                  style={{ paddingLeft: '3rem' }}
                  value={formData.startTime}
                  onChange={e => setFormData({...formData, startTime: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">End Time</label>
              <div style={{ position: 'relative' }}>
                <Clock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
                <input 
                  type="time" 
                  className="glass-input" 
                  style={{ paddingLeft: '3rem' }}
                  value={formData.endTime}
                  onChange={e => setFormData({...formData, endTime: e.target.value})}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Your ID</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
              <input 
                type="text" 
                className="glass-input" 
                style={{ paddingLeft: '3rem' }}
                value={formData.userId}
                onChange={e => setFormData({...formData, userId: e.target.value})}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Meeting Reason</label>
            <div style={{ position: 'relative' }}>
              <FileText size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'rgba(255,255,255,0.5)', pointerEvents: 'none' }} />
              <textarea 
                className="glass-input" 
                style={{ paddingLeft: '3rem', minHeight: '100px', resize: 'vertical' }}
                value={formData.reason}
                onChange={e => setFormData({...formData, reason: e.target.value})}
                required
              />
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button type="button" className="glass-button" onClick={onClose}>Cancel</button>
            <button type="submit" className="glass-button" style={{ background: 'var(--primary)' }}>
              {initialData ? 'Update Booking' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default BookingModal;
