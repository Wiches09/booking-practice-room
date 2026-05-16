import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Calendar.css';
import Button from './Button';

const formatDate = (date) => date.toISOString().split('T')[0];

function Calendar() {
  const { user } = useAuth(); // Get the current user
  const [bookedSlots, setBookedSlots] = useState({});
  const [selections, setSelections] = useState([]);

  // Fetch bookings on initial load
  useEffect(() => {
    const fetchBookings = async () => {
      const response = await fetch('http://localhost:3001/api/bookings');
      setBookedSlots(await response.json());
    };
    fetchBookings();
  }, []);

  const handleSlotClick = async (day, time) => {
    if (!user) {
      alert("Please log in to select or cancel a booking.");
      return;
    }

    const dayString = formatDate(day);
    const bookingInfo = bookedSlots[dayString]?.find(b => b.time === time);

    // cancel booked slot
    if (bookingInfo && bookingInfo.userId === user?.id) {
      if (confirm(`Are you sure you want to cancel the booking for ${time}?`)) {
        try {
          await fetch('http://localhost:3001/api/bookings/cancel', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ day: dayString, time, user }),
          });
          const updatedBookings = await (await fetch('http://localhost:3001/api/bookings')).json();
          setBookedSlots(updatedBookings);
          alert('Booking cancelled!');
        } catch (error) {
          alert('Failed to cancel booking.');
        }
      }
    } 
    // booking new slot
    else if (!bookingInfo) {
      const currentSelection = { day: dayString, time };
      const isSelected = selections.some(s => s.day === dayString && s.time === time);
      setSelections(isSelected ? selections.filter(s => !(s.day === dayString && s.time === time)) : [...selections, currentSelection]);
    }
  };

  // submit booking
  const handleBookingSubmit = async () => {
    try {
      await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selections, user }), // Pass user info
      });
      const updatedBookings = await (await fetch('http://localhost:3001/api/bookings')).json();
      setBookedSlots(updatedBookings);
      setSelections([]);
      alert('Booking successful!');
    } catch (error) { alert('Booking failed.'); }
  };

  const days = Array.from({ length: 5 }, (_, i) => new Date(Date.now() + i * 86400000));
  const hours = Array.from({ length: 10 }, (_, i) => `${i + 10}:00`);

  return (
    <div className="schedule-container">
      <table className="schedule-table">
        <thead>
          <tr>
            <th className="time-header">Time</th>
              {days.map(day => (
            <th key={formatDate(day)}>
            {day.toLocaleDateString('en-US', { weekday: 'short' })}
            <br />
          <span className="date-number">{day.getDate()}</span>
            </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hours.map(hour => (
            <tr key={hour}>
              <td className="time-cell">{hour}</td>
              {days.map(day => {
                const dayString = formatDate(day);
                const bookingInfo = bookedSlots[dayString]?.find(b => b.time === hour);
                const isBooked = !!bookingInfo;
                const isBookedByUser = isBooked && bookingInfo.userId === user?.id;
                const isSelected = selections.some(s => s.day === dayString && s.time === hour);

                return (
                  <td
                    key={dayString + hour}
                    onClick={() => handleSlotClick(day, hour)}
                    className={`slot ${isBooked ? 'booked' : 'available'} ${isBookedByUser ? 'booked-by-user' : ''} ${isSelected ? 'selected' : ''}`}
                  ></td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {selections.length > 0 && (
        <div className="booking-summary">
          <Button onClick={handleBookingSubmit} disabled={!user}>
            {user ? `Confirm Booking (${selections.length})` : 'Login to Book'}
          </Button>
        </div>
      )}
    </div>
  );
}

export default Calendar;