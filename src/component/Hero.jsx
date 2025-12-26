import Condition from './Condition'
import Contact from './Contact'
import './Header.css'
function Hero() {
    return (
        <div>
            <div class="first">
                <div class="overlay">
                    <h1 class="content">Welcome To Indian Railways</h1>
                    <p class="book">Book Train Tickets Easily</p>
                    <div class="btn">
                        {/* <button ><Link to='./Seatavailability'>Book Now</Link></button> */}
                    </div>
                </div>
            </div>

            <div className='title'>
                <h1>Happy To Your Journey</h1>
            </div>
            <div className='container2'>
                <div className='con2-para'>
                    <p>Train is a premier train booking system designed to help travelers across India easily plan, book, and manage their train journeys.
                        This innovative application offers a wide range of features and benefits, making it the ideal choice for daily commuters as well as tourists exploring the diverse cities, states, and scenic landscapes of India.</p>
                    <p>Find trains easily by entering your departure and destination stations. Discover the best routes, timings, and nearby stations instantly</p>
                    <p>Check real-time seat availability for all classes—Sleeper, AC, Chair Car, and more. Plan your journey with accurate and instant updates.</p>
                    <p>Book your train tickets quickly and securely. Choose your coach, confirm your seat, and complete payment in just a few steps.</p>
                </div>
                <div>
                    <img src="./train2.webp" alt="" height={300} width={400} />
                </div>
            </div>
            <Condition />
            <Contact />
        </div>
    )
}
export default Hero;