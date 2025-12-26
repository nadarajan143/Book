import React from "react";
import'./About.css'
function About() {
  return (
    <div className="about">
      <h2>About Indian Railways</h2>
      <img
        src="./aboutimage.png"
        alt="Indian Railways Train"
        className="about-img"
      />

      <p>
        Indian Railways is one of the largest railway networks in the world and
        plays a vital role in connecting cities, towns, and villages across
        India. It provides safe, affordable, and reliable transportation to
        millions of passengers every day.
      </p>

      <p>
        Established in 1853, Indian Railways has grown into a vast transportation
        system operating passenger trains, express services, superfast trains,
        and modern high-speed services such as the Vande Bharat Express.
      </p>

      <p>
        With a strong focus on passenger comfort and safety, Indian Railways
        offers digital services like online ticket booking, live train status,
        catering services, and improved station facilities, contributing
        significantly to national development and tourism.
      </p>

      <h3>Achievements & Recognition</h3>
      <img
        src="./certificate.png"
        alt="Indian Railways Awards and Medals"
        className="about-img small"
      />

      <p>
        These achievements reflect Indian Railways dedication to maintaining
        high safety standards, adopting modern technologies, and continuously
        improving passenger experience. The awards and certifications highlight
        its commitment to excellence and sustainable growth.
      </p>
    </div>
  );
}

export default About;
