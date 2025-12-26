// import { useState } from "react";
// import axios from "axios";

// function Seatavailability() {
//   const [trainNo, setTrainNo] = useState("");
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [date, setDate] = useState("");
//   const [classType, setClassType] = useState("SL");
//   const [quota, setQuota] = useState("GN");
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const checkSeat = async () => {
//     if (!trainNo || !from || !to || !date) {
//       alert("All fields fill pannunga");
//       return;
//     }

//     setLoading(true);
//     setResult(null);

//     const formattedDate = date.split("-").reverse().join("-");

//     try {
//       const response = await axios.get(
//         "https://irctc1.p.rapidapi.com/api/v1/checkSeatAvailability?classType=2A&fromStationCode=ST&quota=GN&toStationCode=BVI&trainNo=19038",
//         {
//           params: {
//             trainNo: trainNo,
//             fromStationCode: from,
//             toStationCode: to,
//             classType: classType,
//             quota: quota,
//             date: formattedDate,
//           },
//           headers: {
//             "X-RapidAPI-Key": "e89be02ad3mshb3bbc4636b3ef89p1747a6jsn50ef28e10885",
//             "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
//           },
//         }
//       );

//       setResult(response.data);
//     } catch (error) {
//       console.error(error);

//       if (error.response) {
//         alert(error.response.data?.message || "API error");
//       } else if (error.request) {
//         alert("Server response illa");
//       } else {
//         alert("Something went wrong");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
//       <h2>🚆 Seat Availability</h2>

//       <input
//         placeholder="Train No (19038)"
//         value={trainNo}
//         onChange={(e) => setTrainNo(e.target.value)}
//       />
//       <br /><br />

//       <input
//         placeholder="From Station Code (MDU)"
//         value={from}
//         onChange={(e) => setFrom(e.target.value.toUpperCase())}
//       />
//       <br /><br />

//       <input
//         placeholder="To Station Code (SCT)"
//         value={to}
//         onChange={(e) => setTo(e.target.value.toUpperCase())}
//       />
//       <br /><br />

//       <input
//         type="date"
//         value={date}
//         onChange={(e) => setDate(e.target.value)}
//       />
//       <br /><br />

//       <select value={classType} onChange={(e) => setClassType(e.target.value)}>
//         <option value="SL">Sleeper (SL)</option>
//         <option value="3A">3AC</option>
//         <option value="2A">2AC</option>
//         <option value="1A">1AC</option>
//       </select>
//       <br /><br />

//       <button onClick={checkSeat} disabled={loading}>
//         {loading ? "Checking..." : "Check Seat"}
//       </button>

//       <hr />

//       {result && result.data && (
//         <div>
//           <h3>{result.train_name || "Train Details"}</h3>

//           {result.data.map((item, index) => (
//             <div
//               key={index}
//               style={{
//                 border: "1px solid green",
//                 margin: "10px",
//                 padding: "10px",
//               }}
//             >
//               <p><b>Date:</b> {item.date}</p>
//               <p><b>Status:</b> {item.currentStatus}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Seatavailability;
