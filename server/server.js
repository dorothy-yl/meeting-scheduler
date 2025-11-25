const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname, 'data');
const ROOMS_FILE = path.join(DATA_DIR, 'rooms.json');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

// Helper to read data
const readData = (file) => {
  if (!fs.existsSync(file)) return [];
  const data = fs.readFileSync(file);
  return JSON.parse(data);
};

// Helper to write data
const writeData = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

// GET /api/rooms - Search and Filter
app.get('/api/rooms', (req, res) => {
  const { date, startTime, endTime, capacity, equipment } = req.query;
  let rooms = readData(ROOMS_FILE);
  const bookings = readData(BOOKINGS_FILE);

  // Filter by capacity
  if (capacity) {
    rooms = rooms.filter(r => r.capacity >= parseInt(capacity));
  }

  // Filter by equipment (comma separated list)
  if (equipment) {
    const requiredEquip = equipment.split(',');
    rooms = rooms.filter(r => 
      requiredEquip.every(e => r.equipment.includes(e))
    );
  }

  // Filter by availability
  if (date && startTime && endTime) {
    const requestedStart = new Date(`${date}T${startTime}`);
    const requestedEnd = new Date(`${date}T${endTime}`);

    const occupiedRoomIds = bookings
      .filter(b => {
        if (b.date !== date) return false;
        const bookingStart = new Date(`${b.date}T${b.startTime}`);
        const bookingEnd = new Date(`${b.date}T${b.endTime}`);
        
        // Check overlap
        return (
          (requestedStart >= bookingStart && requestedStart < bookingEnd) ||
          (requestedEnd > bookingStart && requestedEnd <= bookingEnd) ||
          (requestedStart <= bookingStart && requestedEnd >= bookingEnd)
        );
      })
      .map(b => b.roomId);

    rooms = rooms.map(r => ({
      ...r,
      status: occupiedRoomIds.includes(r.id) ? 'occupied' : 'available'
    }));
  }

  res.json(rooms);
});

// GET /api/bookings - Get bookings (optional filter by userId)
app.get('/api/bookings', (req, res) => {
  const { userId } = req.query;
  let bookings = readData(BOOKINGS_FILE);
  if (userId) {
    bookings = bookings.filter(b => b.userId === userId);
  }
  // Enrich with room name
  const rooms = readData(ROOMS_FILE);
  bookings = bookings.map(b => {
    const room = rooms.find(r => r.id === b.roomId);
    return { ...b, roomName: room ? room.name : 'Unknown Room' };
  });
  res.json(bookings);
});

// POST /api/bookings - Create a booking
app.post('/api/bookings', (req, res) => {
  const { roomId, userId, date, startTime, endTime, reason } = req.body;
  
  if (!roomId || !userId || !date || !startTime || !endTime) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const bookings = readData(BOOKINGS_FILE);
  
  // Check conflicts
  const requestedStart = new Date(`${date}T${startTime}`);
  const requestedEnd = new Date(`${date}T${endTime}`);

  const conflict = bookings.find(b => {
    if (b.roomId !== roomId || b.date !== date) return false;
    const bookingStart = new Date(`${b.date}T${b.startTime}`);
    const bookingEnd = new Date(`${b.date}T${b.endTime}`);
    
    return (
      (requestedStart >= bookingStart && requestedStart < bookingEnd) ||
      (requestedEnd > bookingStart && requestedEnd <= bookingEnd) ||
      (requestedStart <= bookingStart && requestedEnd >= bookingEnd)
    );
  });

  if (conflict) {
    return res.status(409).json({ error: 'Room is already booked for this time slot' });
  }

  const newBooking = {
    id: Date.now().toString(),
    roomId,
    userId,
    date,
    startTime,
    endTime,
    reason,
    createdAt: new Date().toISOString()
  };

  bookings.push(newBooking);
  writeData(BOOKINGS_FILE, bookings);

  res.status(201).json(newBooking);
});

// DELETE /api/bookings/:id - Cancel a booking
app.delete('/api/bookings/:id', (req, res) => {
  const { id } = req.params;
  let bookings = readData(BOOKINGS_FILE);
  const initialLength = bookings.length;
  
  bookings = bookings.filter(b => b.id !== id);
  
  if (bookings.length === initialLength) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  writeData(BOOKINGS_FILE, bookings);
  res.json({ message: 'Booking cancelled successfully' });
});

// PUT /api/bookings/:id - Update a booking
app.put('/api/bookings/:id', (req, res) => {
  const { id } = req.params;
  const { roomId, date, startTime, endTime, reason } = req.body;
  
  let bookings = readData(BOOKINGS_FILE);
  const bookingIndex = bookings.findIndex(b => b.id === id);
  
  if (bookingIndex === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  // Check conflicts (excluding current booking)
  const requestedStart = new Date(`${date}T${startTime}`);
  const requestedEnd = new Date(`${date}T${endTime}`);

  const conflict = bookings.find(b => {
    if (b.id === id) return false; // Skip self
    if (b.roomId !== roomId || b.date !== date) return false;
    
    const bookingStart = new Date(`${b.date}T${b.startTime}`);
    const bookingEnd = new Date(`${b.date}T${b.endTime}`);
    
    return (
      (requestedStart >= bookingStart && requestedStart < bookingEnd) ||
      (requestedEnd > bookingStart && requestedEnd <= bookingEnd) ||
      (requestedStart <= bookingStart && requestedEnd >= bookingEnd)
    );
  });

  if (conflict) {
    return res.status(409).json({ error: 'Room is already booked for this time slot' });
  }

  // Update booking
  const updatedBooking = {
    ...bookings[bookingIndex],
    roomId,
    date,
    startTime,
    endTime,
    reason,
    updatedAt: new Date().toISOString()
  };

  bookings[bookingIndex] = updatedBooking;
  writeData(BOOKINGS_FILE, bookings);

  res.json(updatedBooking);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
