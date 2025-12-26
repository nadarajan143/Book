import { Link } from 'react-router-dom'
import './Header.css'
import { auth } from '../firebase';
function Header() {

    const handleLogout = () => {
        auth.signOut();
        alert("Logged out!");
    };

    return (
        <div>
            <div className='container'>
                <div>
                    <img src="./railwayslogo.png" alt="" height={80} width={80} />
                </div>
                <div className='nav'>

                    <li><Link to='/'>HOME</Link></li>
                    <li><Link to='/About'>ABOUT</Link></li>
                    <li><Link to='/Seat'>SEAT AVAILABILITY</Link></li>
                    <li><Link to='/Ticket'>TICKAT BOOKING</Link></li>
                    <li><Link to='/Login'>LOGIN</Link></li>
                    <li><Link to='/Register'>REGISTER</Link></li>
                </div>
            </div>
        </div>
    )
}
export default Header;
