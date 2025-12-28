import { useEffect, useState } from "react";
import './Seat.css';
import { Link } from "react-router-dom";

function SeatAvailability() {
  const [data, setData] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/seatAvailability")
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.log(err));
  }, []);

  const handleSearch = () => {
    const match = data.find(
      t =>
        t.from === from.toUpperCase().trim() &&
        t.to === to.toUpperCase().trim()
    );

    setResult(match || null);
  };

  return (
    <div className="seat-container">
      <h2 className="seat-title">Seat Availability</h2>

      <input
        className="seat-input"
        placeholder="From"
        value={from}
        onChange={(e) => setFrom(e.target.value)}/>
        <br/>
      <input
        className="seat-input"
        placeholder="To"
        value={to}
        onChange={(e) => setTo(e.target.value)}/>
        <br/>
      <div className="seat-button">
      <button className='seat-btn'onClick={handleSearch}>Check Seats</button>
      <button className="seat-btn"><Link to='/Ticket'>BookTicket</Link></button>
      </div>
      {result && (
        <div className="result-box">
          <h3 className="train-name">{result.trainName} ({result.trainNo})</h3>
          {result.seats.map((s, i) => (
            <p className="seat-row" key={i}>
            <b>{s.class}</b> :{s.available} seats available
            </p>
          ))}
        </div>
      )}

      {!result && from && to && <p className="no-result">No train found ❌</p>}
    </div>
  );
}

export default SeatAvailability;
