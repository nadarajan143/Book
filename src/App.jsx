import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./component/Header";
import Hero from "./component/Hero";
import Login from "./component4/Login";
import Register from "./component4/Register";
import Ticketbook from "./component3/Ticketbook";
import About from "./component/component1/About";
import SeatAvailability from "./component2/Seatavailability";
import Footer from "./component/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Seat" element={<SeatAvailability />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ticket" element={<Ticketbook />} />
      </Routes>
    <Footer/>

    </BrowserRouter>
  );
}

export default App;
