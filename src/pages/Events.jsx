// import './Events.css';
// import { Link } from 'react-router-dom';

// const Events = () => {
//     return (
//         <div className="events-page-bg">
//             <div className="container" style={{ paddingTop: '80px', paddingBottom: '60px' }}>
//                 <div className="page-title text-center mb-5 mt-4">
//                     <h2 style={{ color: '#1e3a8a', fontWeight: 'bold' }}>📅 Upcoming College Events</h2>
//                 </div>

//                 {/* EVENT 1 */}
//                 <div className="event-card">
//                     <div className="event-img">
//                         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8canmLfWQJns5mmOddsqfnnFNMB2XCxrB9g&s" alt="Symposium" />
//                     </div>
//                     <div className="event-content">
//                         <div className="event-title h4 fw-bold">Symposium</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Date:</span> 23 / 01 / 2026</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Venue:</span> Main Hall</div>
//                         <Link to="/register" className="btn btn-outline-primary mt-3">Register</Link>
//                     </div>
//                 </div>

//                 {/* EVENT 2 */}
//                 <div className="event-card">
//                     <div className="event-img">
//                         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi88e-wCAZ8Yz8MsnDI-L7YdYxFTMxCFvXgg&s" alt="Hackathon" />
//                     </div>
//                     <div className="event-content">
//                         <div className="event-title h4 fw-bold">Hackathon</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Date:</span> 05 / 02 / 2026</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Venue:</span> Lab Block</div>
//                         <Link to="/register" className="btn btn-outline-primary mt-3">Register</Link>
//                     </div>
//                 </div>

//                 {/* EVENT 3 */}
//                 <div className="event-card">
//                     <div className="event-img">
//                         <img src="https://tmgcollege.edu.in/wp-content/uploads/2022/08/cultural.png" alt="Cultural Fest" />
//                     </div>
//                     <div className="event-content">
//                         <div className="event-title h4 fw-bold">Cultural Fest</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Date:</span> 15 / 02 / 2026</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Venue:</span> Open Auditorium</div>
//                         <Link to="/register" className="btn btn-outline-primary mt-3">Register</Link>
//                     </div>
//                 </div>

//                 {/* EVENT 4 */}
//                 <div className="event-card">
//                     <div className="event-img">
//                         <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644" alt="Paper Presentation" />
//                     </div>
//                     <div className="event-content">
//                         <div className="event-title h4 fw-bold">Paper Presentation</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Date:</span> 28 / 02 / 2026</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Venue:</span> Seminar Hall</div>
//                         <Link to="/register" className="btn btn-outline-primary mt-3">Register</Link>
//                     </div>
//                 </div>

//                 {/* EVENT 5 */}
//                 <div className="event-card">
//                     <div className="event-img">
//                         <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" alt="Workshop" />
//                     </div>
//                     <div className="event-content">
//                         <div className="event-title h4 fw-bold">Workshop</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Date:</span> 10 / 03 / 2026</div>
//                         <div className="event-info"><span className="fw-bold text-primary">Venue:</span> IT Block</div>
//                         <Link to="/register" className="btn btn-outline-primary mt-3">Register</Link>
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default Events;


import './Events.css'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'

const Events = () => {

    const [events, setEvents] = useState([])

    useEffect(() => {

        axios.get("http://localhost:3000/events")
            .then((res) => {
                console.log(res.data)
                setEvents(res.data)
            })

    }, [])



    return (

        <div className="events-page-bg">

            <div className="container" style={{ paddingTop: '80px', paddingBottom: '60px' }}>

                <div className="page-title text-center mb-5 mt-4">
                    <h2 style={{ color: '#1e3a8a', fontWeight: 'bold' }}>
                        📅 Upcoming College Events
                    </h2>
                </div>

                {events.map((e, i) => (

                    <div className="event-card" key={i}>

                        <div className="event-img">
                            <img src={e.image} alt={e.eventname} />
                        </div>

                        <div className="event-content">

                            <div className="event-info">
                                <span className="fw-bold text-primary">Event Name:</span> {e.eventname}
                            </div>

                            <div className="event-info">
                                <span className="fw-bold text-primary">Date:</span> {e.date}
                            </div>

                            <div className="event-info">
                                <span className="fw-bold text-primary">Venue:</span> {e.venue}
                            </div>

                            <Link to="/register" className="btn btn-outline-primary mt-3">
                                Register
                            </Link>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    )

}

export default Events
