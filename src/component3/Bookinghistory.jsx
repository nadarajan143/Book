// import { useEffect, useState } from "react";

// function Bookinghistory() {
//   const [bookings, setBookings] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:3000/bookings")
//       .then(res => res.json())
//       .then(data => setBookings(data));
//   }, []);

//   return (
//     <div>
//       <h3>All Bookings</h3>
//       {bookings.map(b => (
//         <p key={b.id}>
//           {b.name} - {b.train}
//         </p>
//       ))}
//     </div>
//   );
// }

// export default Bookinghistory;
