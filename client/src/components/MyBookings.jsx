import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, FileText, Trash2, Edit2 } from 'lucide-react';
import BookingModal from './BookingModal';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [editingBooking, setEditingBooking] = useState(null);
  const [cancelConfirm, setCancelConfirm] = useState(null); // { id, bookingInfo }
  const userId = 'user123'; // Hardcoded for demo

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/bookings?userId=${userId}`);
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelClick = (id) => {
    // 查找要删除的预订信息用于日志
    const bookingToCancel = bookings.find(b => b.id === id);
    console.log('[删除预订] 点击删除按钮', {
      bookingId: id,
      bookingInfo: bookingToCancel ? {
        roomName: bookingToCancel.roomName,
        date: bookingToCancel.date,
        time: `${bookingToCancel.startTime} - ${bookingToCancel.endTime}`,
        reason: bookingToCancel.reason
      } : '未找到预订信息',
      timestamp: new Date().toISOString()
    });

    // 显示确认对话框
    setCancelConfirm({
      id,
      bookingInfo: bookingToCancel
    });
  };

  const handleCancelConfirm = async () => {
    if (!cancelConfirm) return;

    const { id } = cancelConfirm;
    console.log('[删除预订] 用户确认删除，开始发送删除请求', {
      bookingId: id,
      apiUrl: `http://localhost:5000/api/bookings/${id}`,
      timestamp: new Date().toISOString()
    });

    try {
      const response = await axios.delete(`http://localhost:5000/api/bookings/${id}`);
      console.log('[删除预订] 删除请求成功', {
        bookingId: id,
        response: response.data,
        timestamp: new Date().toISOString()
      });

      // 使用函数式更新确保使用最新的状态
      setBookings(prevBookings => {
        const updatedBookings = prevBookings.filter(b => b.id !== id);
        console.log('[删除预订] 更新本地状态', {
          bookingId: id,
          remainingBookingsCount: updatedBookings.length,
          timestamp: new Date().toISOString()
        });
        return updatedBookings;
      });

      // 关闭确认对话框
      setCancelConfirm(null);
    } catch (err) {
      console.error('[删除预订] 删除失败', {
        bookingId: id,
        error: err.message,
        response: err.response?.data,
        status: err.response?.status,
        timestamp: new Date().toISOString()
      });
      const errorMessage = err.response?.data?.error || '取消预订失败，请稍后重试';
      alert(errorMessage);
      setCancelConfirm(null);
    }
  };

  const handleCancelCancel = () => {
    if (cancelConfirm) {
      console.log('[删除预订] 用户取消了删除操作', { bookingId: cancelConfirm.id });
    }
    setCancelConfirm(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h2 style={{ marginBottom: '2rem' }}>My Bookings</h2>
      
      {bookings.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Calendar size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <p>No bookings found. Go find a room!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2">
          <AnimatePresence>
            {bookings.map(booking => (
              <motion.div 
                key={booking.id} 
                className="glass-panel"
                style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, height: 0, marginBottom: 0, padding: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{booking.roomName}</h3>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className="glass-button"
                      style={{ padding: '0.5rem', background: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc', border: '1px solid rgba(99, 102, 241, 0.3)' }}
                      onClick={() => setEditingBooking(booking)}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      className="glass-button btn-danger"
                      style={{ padding: '0.5rem' }}
                      onClick={() => handleCancelClick(booking.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={16} />
                    <span>{booking.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Clock size={16} />
                    <span>{booking.startTime} - {booking.endTime}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FileText size={16} />
                    <span>{booking.reason}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {editingBooking && (
          <BookingModal 
            room={{ id: editingBooking.roomId, name: editingBooking.roomName }} // Mock room object
            initialData={editingBooking}
            onClose={() => setEditingBooking(null)}
            onSuccess={() => {
              fetchBookings();
              setEditingBooking(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* 删除确认对话框 */}
      <AnimatePresence>
        {cancelConfirm && (
          <div className="modal-overlay" onClick={handleCancelCancel}>
            <motion.div 
              className="glass-panel" 
              style={{ width: '100%', maxWidth: '400px', padding: '2rem', background: 'rgba(30, 41, 59, 0.95)' }}
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              <h2 style={{ margin: 0, marginBottom: '1rem', color: '#fff' }}>确认删除</h2>
              <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
                确定要取消这个预订吗？此操作无法撤销。
              </p>
              {cancelConfirm.bookingInfo && (
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.05)', 
                  padding: '1rem', 
                  borderRadius: '0.5rem', 
                  marginBottom: '2rem',
                  color: 'var(--text-muted)'
                }}>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong>房间：</strong>{cancelConfirm.bookingInfo.roomName}
                  </div>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong>日期：</strong>{cancelConfirm.bookingInfo.date}
                  </div>
                  <div>
                    <strong>时间：</strong>{cancelConfirm.bookingInfo.time}
                  </div>
                </div>
              )}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  className="glass-button" 
                  onClick={handleCancelCancel}
                  style={{ background: 'rgba(255, 255, 255, 0.1)' }}
                >
                  取消
                </button>
                <button 
                  type="button" 
                  className="glass-button btn-danger" 
                  onClick={handleCancelConfirm}
                  style={{ background: 'rgba(244, 63, 94, 0.3)', border: '1px solid rgba(244, 63, 94, 0.5)' }}
                >
                  确认删除
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MyBookings;
