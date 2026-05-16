import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// --- Mock Data (Updated to include userId) ---
const mockUser = { id: 1, username: 'test', password: '123' };
let bookings = {
  // Each booking is now an object with time and the user's ID
  '2025-10-16': [{ time: '14:00', userId: 1 }],
  '2025-10-17': [{ time: '11:00', userId: 1 }, { time: '12:00', userId: 1 }],
};

// --- API Endpoints ---
app.get('/api/bookings', (req, res) => res.json(bookings));
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === mockUser.username && password === mockUser.password) {
    // If correct, send back user info
    res.json({ success: true, user: { id: mockUser.id, username: mockUser.username } });
  } else {
    // If incorrect, send back an error
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});

// --- BOOKING ENDPOINT (Updated to store userId) ---
app.post('/api/bookings', (req, res) => {
  const { selections, user } = req.body;
  if (!user) return res.status(401).json({ message: 'Must be logged in to book.' });

  selections.forEach(booking => {
    if (!bookings[booking.day]) bookings[booking.day] = [];
    bookings[booking.day].push({ time: booking.time, userId: user.id });
  });

  console.log('Updated bookings:', bookings);
  res.status(201).json({ message: 'Booking successful!' });
});

// --- NEW CANCELLATION ENDPOINT ---
app.post('/api/bookings/cancel', (req, res) => {
  const { day, time, user } = req.body;
  if (!user) return res.status(401).json({ message: 'Must be logged in to cancel.' });

  if (bookings[day]) {
    // Filter out the booking that matches the day, time, and user
    bookings[day] = bookings[day].filter(
      b => !(b.time === time && b.userId === user.id)
    );
    console.log('Booking cancelled. New bookings:', bookings);
    res.json({ message: 'Cancellation successful!' });
  } else {
    res.status(404).json({ message: 'Booking not found.' });
  }
});

// --- Start Server ---
const PORT = 3001;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));