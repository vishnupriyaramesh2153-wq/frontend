import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import axios from "axios";

const StudentDashboard = () => {
    const [activeView, setActiveView] = useState('view');

    // States for Register Event
    const [selectedEvent, setSelectedEvent] = useState({ name: '', date: '', venue: '', topics: [] });
    const [sname, setSname] = useState('');
    const [regno, setRegno] = useState('');
    const [dept, setDept] = useState('');
    const [errors, setErrors] = useState({});
    const [events, setEvents] = useState([]);
    const [myEvents, setMyEvents] = useState([]);
    const [selectedTopic, setSelectedTopic] = useState('');
    const [recommendedEvent, setRecommendedEvent] = useState(null);
    const [registrations, setRegistrations] = useState([]);


    useEffect(() => {
        axios.get("http://localhost:3000/events")
            .then((res) => {
                setEvents(res.data);

                const random = res.data[Math.floor(Math.random() * res.data.length)];
                setRecommendedEvent(random);
            });

        axios.get("http://localhost:3000/viewregistration")
            .then((res) => {
                setRegistrations(res.data);
            });

    }, []);





    useEffect(() => {
        const student = JSON.parse(localStorage.getItem("student"));

        console.log("Student:", student);

        if (student) {
            setSname(student.name || "");
            setRegno(student.regNo || student.regno || "");
            setDept(student.dept || "");
        }
    }, []);




    useEffect(() => {
        if (regno) {
            const fetchMyEvents = () => {
                axios.get(`http://localhost:3000/myevents/${regno}`)
                    .then((res) => {
                        setMyEvents(res.data);
                    })
                    .catch((err) => {
                        console.log(err);
                    });
            };

            fetchMyEvents();

            const interval = setInterval(fetchMyEvents, 3000);

            return () => clearInterval(interval);
        }
    }, [regno]);

    const links = [
        { id: 'view', label: 'View Events', icon: '📅' },
        { id: 'register', label: 'Register Event', icon: '📝' },
        { id: 'my', label: 'My Registered Events', icon: '✅' }
    ];

    const handleSelectEvent = (name, date, venue, topics) => {
        setSelectedEvent({ name, date, venue, topics });
        setActiveView('register');
    };



    const confirmRegister = () => {
        let newErrors = {};

        if (!sname) newErrors.sname = "Required";
        if (!regno) newErrors.regno = "Required";
        if (!dept) newErrors.dept = "Required";

        setErrors(newErrors);

        if (!newErrors.sname && !newErrors.regno && !newErrors.dept) {

            if (!selectedEvent.name) {
                alert('Please select an event first from "View Events" page.');
                return;
            }

            const alreadyRegistered = myEvents.some(
                (e) => e.eventName === selectedEvent.name
            );

            if (alreadyRegistered) {
                alert("Already Registered for this event");
                return;
            }

            // ⭐ Data object create
            if (!selectedTopic) {
                alert("Please select topic");
                return;
            }
            const data = {

                studentName: sname,
                regNo: regno,
                dept: dept,
                eventName: selectedEvent.name,
                date: selectedEvent.date,
                venue: selectedEvent.venue,
                topic: selectedTopic,
                status: "Pending"
            };

            console.log(data);

            // ⭐ axios POST
            axios.post("http://localhost:3000/regeve", data)
                .then((res) => {
                    alert("Event Registered Successfully!");
                    axios.get(`http://localhost:3000/myevents/${regno}`)

                        .then((res) => {
                            setMyEvents(res.data);
                            setSelectedTopic('');
                            setActiveView('my')
                        })
                })
                .catch((err) => {
                    console.log(err);
                });

        }
    };



    const renderViewEvents = () => (
        <div id="view">
            <h3 className="mb-4">📅 View Events</h3>
            {/* RecommendedEvent for ui show */}

            {recommendedEvent && (
                <div className="alert alert-info mb-4">
                    🤖 Recommended Event for You: <b>{recommendedEvent.eventname}</b>
                </div>
            )}

            {events.map((e, i) => (
                <div key={i} className="card-box shadow-sm p-4 text-center rounded bg-white mb-3">

                    <p><b>Event Name:</b> {e.eventname}</p>
                    <p><b>Date:</b> {e.date}</p>
                    <p><b>Venue:</b> {e.venue}</p>
                    <p>
    {
        registrations.filter(r => r.eventName === e.eventname).length > 5
            ? "🔥 Highly Popular Event"
            : "⭐ Moderate Interest Event"
    }
</p>


                    <button
                        className="btn btn-primary"
                        onClick={() => handleSelectEvent(e.eventname, e.date, e.venue, e.topics)}
                    >
                        Register
                    </button>

                </div>
            ))}
        </div>
    );

    const renderRegisterEvent = () => (
        <div id="register">
            <h3 className="mb-4">📝 Register Event</h3>
            <div className="card-box shadow-sm p-4 bg-white rounded">
                <h5 className="text-primary mb-3">Event Details</h5>
                <label className="form-label">Event Name</label>
                <input type="text" className="form-control mb-2" value={selectedEvent.name} readOnly />
                <label className="form-label">Date</label>
                <input type="text" className="form-control mb-2" value={selectedEvent.date} readOnly />
                <label className="form-label">Venue</label>
                <input type="text" className="form-control mb-3" value={selectedEvent.venue} readOnly />

                <label className="form-label">Select Topic</label>
                <select
                    className="form-control mb-3"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                >
                    <option value="">Choose Topic</option>
                    {selectedEvent.topics?.map((topic, i) => (
                        <option key={i} value={topic}>{topic}</option>
                    ))}
                </select>

                <hr />
                <h5 className="text-success mb-3">Student Details</h5>

                <label className="form-label">Student Name</label>
                <input type="text" className="form-control mb-1" value={sname} readOnly />
                <div className="text-danger mb-2" style={{ fontSize: '14px' }}>{errors.sname}</div>

                <label className="form-label">Register Number</label>
                <input type="text" className="form-control mb-1" value={regno} readOnly />
                <div className="text-danger mb-2" style={{ fontSize: '14px' }}>{errors.regno}</div>

                <label className="form-label">Department</label>
                <input type="text" className="form-control mb-2" value={dept} readOnly />
                <div className="text-danger mb-3" style={{ fontSize: '14px' }}>{errors.dept}</div>

                <button className="btn btn-success w-100" onClick={confirmRegister}>Confirm Register</button>
            </div>
        </div>
    );

    const renderMyEvents = () => (
        <div id="my">
            <h3 className="mb-4">✅ My Registered Events</h3>

            {myEvents.some(e => e.status === "Approved") && (
                <div className="alert alert-success">
                    🔔 One or more events approved successfully
                </div>
            )}

            {myEvents.length === 0 ? (
                <p>No events registered yet</p>
            ) : (
                myEvents.map((e, i) => (
                    <div key={i} className="card shadow-sm p-3 mb-3">

                        <p><b>Event:</b> {e.eventName}</p>
                        <p><b>Topic:</b> {e.topic}</p>
                        <p><b>Date:</b> {e.date}</p>
                        <p><b>Venue:</b> {e.venue}</p>
                        <p>
                            <b>Status:</b>{" "}
                            <span className={`badge ${e.status === "Approved" ? "bg-success" : "bg-warning text-dark"}`}>
                                {e.status}
                            </span>
                        </p>

                    </div>
                ))
            )}

        </div>
    );


    return (
        <DashboardLayout
            title="🎓 Student Panel"
            bgClass="bg-student"
            links={links}
            activeView={activeView}
            setActiveView={setActiveView}
        >
            {activeView === 'view' && renderViewEvents()}
            {activeView === 'register' && renderRegisterEvent()}
            {activeView === 'my' && renderMyEvents()}
        </DashboardLayout>
    );
};

export default StudentDashboard;
