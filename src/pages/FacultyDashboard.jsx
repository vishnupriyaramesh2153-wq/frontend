import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import axios from "axios";

const FacultyDashboard = () => {
    const [activeView, setActiveView] = useState('create');
    const [filterEvent, setFilterEvent] = useState('all');
    const [registrations, setRegistrations] = useState([]);
    const [createdEvents, setCreatedEvents] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3000/pendingevents")
            .then((res) => {
                setCreatedEvents(res.data);
            });
    }, []);


    useEffect(() => {
        if (activeView === "view" || activeView === "approve") {
            axios.get("http://localhost:3000/viewregistration")
                .then((res) => {
                    setRegistrations(res.data);
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    }, [activeView]);

    const handleApprove = (id) => {
        axios.put(`http://localhost:3000/approveRegistration/${id}`)
            .then(() => {
                alert("Approved Successfully");

                setRegistrations(prev =>
                    prev.map(item =>
                        item._id === id ? { ...item, status: "Approved" } : item
                    )
                );
            })
            .catch((err) => {
                console.log(err);
            });
    };

    const deleteEvent = (id) => {
        axios.delete(`http://localhost:3000/deleteevent/${id}`)
            .then(() => {
                alert("Event deleted successfully");

                axios.get("http://localhost:3000/pendingevents")
                    .then((res) => {
                        setCreatedEvents(res.data);
                    });
            })
            .catch((err) => {
                console.log(err);
            });
    };



    const links = [
        { id: 'create', label: 'Create Events', icon: '➕' },
        { id: 'view', label: 'View Registrations', icon: '📋' },
        { id: 'approve', label: 'Approve Registrations', icon: '✅' }
    ];



    // const filteredCards = filterEvent === 'all' ? studentCards : studentCards.filter(c => c.event === filterEvent);
    const filteredCards =
        filterEvent === 'all'
            ? registrations
            : registrations.filter(c => c.eventName === filterEvent);



    const [eventData, setEventData] = useState({ eventname: '', date: '', venue: '', topics: [''] });
    const [eventErrors, setEventErrors] = useState({});

    const handleCreateEvent = () => {
        let errors = {};
        if (!eventData.eventname.trim()) errors.name = 'Event name is required';
        if (!eventData.date) errors.date = 'Date is required';
        if (!eventData.venue.trim()) errors.venue = 'Venue is required';

        setEventErrors(errors);

        if (Object.keys(errors).length === 0) {
            // eventData.status="Pending"
            console.log(eventData)

            if (eventData.topics.some(t => !t.trim())) {
                alert("Topic cannot be empty");
                return;
            }

            axios.post("http://localhost:3000/cre", eventData)
                .then((res) => {
                    alert("Event Created Successfully!");
                    setEventData({ eventname: '', date: '', venue: '', topics: [''] });

                    axios.get("http://localhost:3000/pendingevents")
                        .then((res) => {
                            setCreatedEvents(res.data);
                        });
                })
                .catch((err) => {
                    console.log(err);
                });

        }
    };


    const renderCreateEvent = () => (
        <div>
            <h3 className="mb-4">➕ Create Event</h3>
            <div className="card-box shadow-sm p-4 bg-white rounded col-md-6" style={{ width: '100%', maxWidth: '100%', margin: '0' }}>
                <div className="mb-3">
                    <label className="form-label">Event Name</label>
                    <input
                        type="text"
                        className={`form-control ${eventErrors.name ? 'is-invalid' : ''}`}
                        value={eventData.eventname}
                        onChange={(e) => setEventData({ ...eventData, eventname: e.target.value })}
                        placeholder="Enter event name"
                    />
                    {eventErrors.name && <div className="invalid-feedback">{eventErrors.name}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">Date</label>
                    <input
                        type="date"
                        className={`form-control ${eventErrors.date ? 'is-invalid' : ''}`}
                        value={eventData.date}
                        onChange={(e) => setEventData({ ...eventData, date: e.target.value })}
                    />
                    {eventErrors.date && <div className="invalid-feedback">{eventErrors.date}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">Venue</label>
                    <input
                        type="text"
                        className={`form-control ${eventErrors.venue ? 'is-invalid' : ''}`}
                        value={eventData.venue}
                        onChange={(e) => setEventData({ ...eventData, venue: e.target.value })}
                        placeholder="Enter venue"
                    />
                    {eventErrors.venue && <div className="invalid-feedback">{eventErrors.venue}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Topics</label>

                    {eventData.topics.map((topic, index) => (
                        <input
                            key={index}
                            type="text"
                            className="form-control mb-2"
                            placeholder={`Topic ${index + 1}`}
                            value={topic}
                            onChange={(e) => {
                                const updatedTopics = [...eventData.topics];
                                updatedTopics[index] = e.target.value;
                                setEventData({ ...eventData, topics: updatedTopics });
                            }}
                        />
                    ))}

                    <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                            setEventData({
                                ...eventData,
                                topics: [...eventData.topics, '']
                            })
                        }
                    >
                        + Add Topic
                    </button>
                </div>




                <button className="btn btn-primary w-100" onClick={handleCreateEvent}>Create Event</button>
            </div>


            <div className="mt-4">
                <h5>Created Events</h5>

                {createdEvents.map((e, i) => (
                    <div key={i} className="card p-3 mb-2">
                        <p><b>{e.eventname}</b></p>
                        <p>{e.date}</p>
                        <p>{e.venue}</p>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteEvent(e._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

        </div>



    );

    const renderViewRegistrations = () => (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                <h3 className="mb-0 text-white">📋 View Registrations</h3>
                <div className="d-flex align-items-center">
                    <label className="me-2 fw-semibold text-white bg-dark bg-opacity-25 px-3 py-2 rounded-pill small">Filter Event:</label>
                    <select className="form-select border-0 shadow-sm rounded-pill px-4" style={{ width: '220px', background: '#f8f9fa' }} value={filterEvent} onChange={(e) => setFilterEvent(e.target.value)}>


                        <option value="all">All Events</option>
                        {[...new Set(registrations.map(r => r.eventName))].map((event, i) => (
                            <option key={i} value={event}>{event}</option>
                        ))}

                    </select>
                </div>
            </div>

            <div className="d-flex flex-column gap-3">
                {filteredCards.map((card, idx) => (
                    <div key={idx} className="card shadow-sm border-0 bg-white p-3 rounded-3">
                        <div className="row align-items-center">

                            <div className="col-md-3">
                                <div className="fw-bold text-primary fs-5">{card.studentName}</div>
                                <div className="text-muted small">ID: {card.regNo}</div>
                            </div>

                            <div className="col-md-3">
                                <div className="text-muted small">Department</div>
                                <div>{card.dept}</div>
                            </div>

                            <div className="col-md-3">
                                <div className="text-muted small">Event Name</div>
                                <div>{card.eventName}</div>
                            </div>

                            <div className="col-md-3 text-md-end">
                                <span className="badge bg-warning text-dark">
                                    {card.status}
                                </span>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>

    );

    const renderApproveRegistrations = () => (
        <div>
            <h3 className="mb-4 text-white">✅ Pending Approvals</h3>
            <div className="d-flex flex-column gap-3">
                {/* {studentCards.filter(c => c.status === 'Pending').map((card, idx) => ( */}
                {registrations.filter(c => c.status === 'Pending').map((card, idx) => (
                    <div key={idx} className="card shadow-sm border-0 bg-white p-3 rounded-3 transition-hover border-start border-4 border-warning">
                        <div className="row align-items-center">
                            <div className="col-md-3">
                                <div className="fw-bold text-primary fs-5">{card.studentName}</div>
                                <div className="text-muted small">Reg No: {card.regNo}</div>
                            </div>
                            <div className="col-md-3">
                                <div className="text-muted small fw-semibold uppercase mb-1">Department</div>
                                <div className="fw-medium">{card.dept}</div>
                            </div>
                            <div className="col-md-3">
                                <div className="text-muted small fw-semibold uppercase mb-1">Request For</div>
                                <div className="fw-medium">{card.eventName}</div>
                            </div>
                            <div className="col-md-3 text-md-end mt-3 mt-md-0">
                                <button className="btn btn-success rounded-pill px-5 py-2 fw-bold shadow-sm" style={{ fontSize: '14px' }} onClick={() => handleApprove(card._id)}>
                                    APPROVE
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {registrations.filter(c => c.status === 'Pending').length === 0 && (
                <div className="text-center py-5">
                    <div className="display-1 text-muted opacity-25">🎉</div>
                    <h5 className="text-white opacity-75">All clear! No pending requests.</h5>
                </div>
            )}
        </div>
    );

    return (
        <DashboardLayout
            title="👨‍🏫 Faculty Panel"
            bgClass="bg-faculty"
            links={links}
            activeView={activeView}
            setActiveView={setActiveView}
        >
            {activeView === 'create' && renderCreateEvent()}
            {activeView === 'view' && renderViewRegistrations()}
            {activeView === 'approve' && renderApproveRegistrations()}
        </DashboardLayout>
    );
};

export default FacultyDashboard;
