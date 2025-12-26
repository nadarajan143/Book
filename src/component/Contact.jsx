import { useState } from "react";
// import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container7">
      <div className="contact-head">
        <h2>Contact Us</h2>
      </div>

      <div className="container8">
        <div className="contact-para">
          <img src="./railwayslogo.png" alt="Railways Logo" />
          <p>
            Have questions about train schedules, seat availability, or ticket
            booking? Please fill out the form below. Our support team will contact
            you shortly.
          </p>
        </div>

        <div className="form-box">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <input type="email" placeholder="Email" required />
              <input type="tel" placeholder="Phone Number" required />
              <button type="submit">Submit</button>
            </form>
          ) : (
            <div className="success-msg">
              <h3>Thank You</h3>
              <p>Your request has been received.</p>
              <p>Our railway support team will contact you within 24 hours.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;
