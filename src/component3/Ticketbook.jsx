import React, { useState } from 'react';
// import Bookinghistory from './Bookinghistory';
import './Ticket.css';

function Ticketbook() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [passengerType, setPassengerType] = useState('');
  const [seatClass, setSeatClass] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const handleBook = () => {
    const newBooking = {
      id: Date.now(),
      from,
      to,
      passengerType,
      seatClass,
      adults,
      children,
      bookingDate: new Date().toISOString().split('T')[0]
    };

    fetch('http://localhost:4000/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newBooking)
    })
      .then(response => response.json())
      .then(data => {
        alert('Booking successful!');
        console.log(data);

        setFrom('');
        setTo('');
        setPassengerType('');
        setSeatClass('');
        setAdults(1);
        setChildren(0);
      })
      .catch(error => console.error('Error:', error));
  };

  return (
    <div className="ticket-container">
      <h2 className="ticket-title">Book Your Ticket</h2>

      <input
        className="ticket-input"
        type="text"
        placeholder="From"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
      />
      <br/>
      <input
        className="ticket-input"
        type="text"
        placeholder="To"
        value={to}
        onChange={(e) => setTo(e.target.value)}
      />
     <br/>
      <select
        className="ticket-input"
        value={passengerType}
        onChange={(e) => setPassengerType(e.target.value)}
      >
        <option value="">Select Passenger Type</option>
        <option value="Adult">Adult</option>
        <option value="Child">Child</option>
      </select>
      <br/>
      <select
        className="ticket-input"
        value={seatClass}
        onChange={(e) => setSeatClass(e.target.value)}
      >
        <option value="">Select Class</option>
        <option value="First Class">First Class</option>
        <option value="Sleeper">Sleeper</option>
        <option value="AC">AC</option>
        <option value="Third AC">Third AC</option>
      </select>

      <div className="passenger-row">
        <div className="passenger-box">
          <label>Adults</label>
          <input
            className="ticket-input"
            type="number"
            value={adults}
            onChange={(e) => setAdults(parseInt(e.target.value) || 0)}
          />
        </div>

        <div className="passenger-box">
          <label>Children</label>
          <input
            className="ticket-input"
            type="number"
            value={children}
            onChange={(e) => setChildren(parseInt(e.target.value) || 0)}
          />
        </div>
      </div>

      <button className="ticket-button" onClick={handleBook}>
        Book Ticket
      </button>

      {/* <Bookinghistory /> */}
    </div>
  );
}

export default Ticketbook;
