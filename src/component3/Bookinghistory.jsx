// import { useEffect, useState } from "react";

// function Bookinghistory() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("http://localhost:4000/bookings")
//       .then((res) => res.json())
//       .then((data) => {
//         // json-server structure correct pannradhu
//         if (Array.isArray(data)) {
//           setBookings(data);
//         } else if (data.bookings) {
//           setBookings(data.bookings);
//         } else {
//           setBookings([]);
//         }
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Fetch error:", err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h3>All Bookings</h3>

//       {loading ? (
//         <p>Loading...</p>
//       ) : bookings.length === 0 ? (
//         <p>No bookings found</p>
//       ) : (
//         bookings.map((b) => (
//           <div
//             key={b.id}
//             style={{
//               border: "1px solid #ccc",
//               padding: "10px",
//               marginBottom: "10px",
//               borderRadius: "6px",
//             }}
//           >
//             <p><b>Name:</b> {b.name}</p>
//             <p><b>Train:</b> {b.train}</p>
//             <p><b>From:</b> {b.from}</p>
//             <p><b>To:</b> {b.to}</p>
//             <p><b>seatClass:</b> {b.seatclass}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default Bookinghistory;
