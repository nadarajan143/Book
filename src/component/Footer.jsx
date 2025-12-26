import './Footer.css'
import { Link } from 'react-router-dom'
function Footer() {
    return (
        <div>
            <footer class="footer">
                <div class="footer-container">

                    <div class="footer-box">
                        <h3>Train Booking</h3>
                        <p>Book train tickets easily and check seat availability online.</p>
                    </div>

                    <div class="footer-box">
                        <h4>Quick Links</h4>
                        <ul>   
                        <li><Link to='/Hero'>HOME</Link></li>
                       <li><Link to='./About'>ABOUT</Link></li>
                        <li><Link to='./Seat'>SEAT AVAILABILITY</Link></li>
                       <li><Link to='/Ticket'>TICKAT BOOKING</Link></li>
                        <li><Link to='/Login'>LOGIN</Link></li>
                        </ul>
                    </div>

                    <div class="footer-box">
                        <h4>Support</h4>
                        <ul>
                            <li>FAQ</li>
                            <li>Cancellation</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>

                    <div class="footer-box">
                        <h4>Contact</h4>
                        <p>Email: support@trainbooking.com</p>
                        <p>Phone: +91 98765 43210</p>
                    </div>

                </div>

                <div class="footer-bottom">
                    © 2025 Train Ticket Booking System
                </div>
            </footer>

        </div>
    )
}
export default Footer;