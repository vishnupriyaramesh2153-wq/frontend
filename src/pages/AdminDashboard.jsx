import { useState, useEffect } from 'react';
import axios from "axios";
import DashboardLayout from '../components/DashboardLayout';

const AdminDashboard = () => {
    const [activeView, setActiveView] = useState('manage');
    const [eventList, setEventList] = useState([])
    const [deptReport, setDeptReport] = useState([]);

    const [report, setReport] = useState({
        totalEvents: 0,
        totalRegistrations: 0
    });

    useEffect(() => {
        axios.get("http://localhost:3000/adminreport")
            .then((res) => {
                setReport(res.data);
            });
    }, []);


    useEffect(() => {
        axios.get("http://localhost:3000/departmentReport")
            .then((res) => {
                setDeptReport(res.data);
            });
    }, []);

    useEffect(() => {
        axios.get("http://localhost:3000/pendingevents")
            .then((res) => {
                setEventList(res.data)
            })
    }, [])

    const links = [
        { id: 'manage', label: 'Manage Users', icon: '👥' },
        { id: 'events', label: 'Events List', icon: '📅' },
        { id: 'report', label: 'View Report', icon: '📊' }
    ];

    const renderManageUsers = () => (
        <div className="w-100">
            <h3 className="mb-4">👥 Users Management</h3>
            <div className="card-box shadow-sm p-0 bg-white rounded overflow-hidden" style={{ width: '100%', maxWidth: '100%', margin: '0' }}>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-primary text-white">
                            <tr>
                                <th>Department</th>
                                <th>Total Registered</th>
                                <th>Approved</th>
                                <th>Participation %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {deptReport.map((d, i) => (
                                <tr key={i}>
                                    <td className="px-4 py-3 fw-semibold">{d.dept}</td>
                                    <td className="px-4 py-3">{d.total}</td>
                                    <td className="px-4 py-3">{d.approved}</td>
                                    <td className="px-4 py-3">
                                        <span className="badge bg-success">
                                            {((d.approved / d.total) * 100).toFixed(0)}%
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    );

    const renderEvents = () => (
        <div>
            <h3 className="mb-4">📅 Pending Events</h3>

            {eventList.length === 0 ? (
                <div className="alert alert-info text-center p-4">
                    ✅ No pending events right now
                </div>
            ) : (
                eventList.map((e, i) => (
                    <div key={i} className="card shadow-sm p-3 mb-3">

                        <p><b>Event:</b> {e.eventname}</p>
                        <p><b>Date:</b> {e.date}</p>
                        <p><b>Venue:</b> {e.venue}</p>
                        <p><b>Status:</b> {e.status}</p>

                        <button
                            className="btn btn-success"
                            onClick={() => {
                                axios.put(`http://localhost:3000/approveevent/${e._id}`)
                                    .then(() => {
                                        alert("Event Approved Successfully ✅")

                                        setEventList(
                                            eventList.filter((item) => item._id !== e._id)
                                        )
                                    })
                                    .catch((err) => {
                                        console.log(err)
                                    })
                            }}
                        >
                            Approve
                        </button>

                    </div>
                ))
            )}
        </div>
    )



    const renderReport = () => (
        <div>
            <h3 className="mb-4">📊 Report Overview</h3>
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 bg-white p-4 h-100 rounded-4">
                        <div className="d-flex align-items-center mb-3">
                            <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">
                                <span style={{ fontSize: '24px' }}>📅</span>
                            </div>
                            <h5 className="mb-0 text-muted">Total Events</h5>
                        </div>
                        <h2 className="fw-bold mb-0">{report.totalEvents}</h2>
                        <small className="text-success fw-semibold">Live event count from database</small>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 bg-white p-4 h-100 rounded-4">
                        <div className="d-flex align-items-center mb-3">
                            <div className="bg-success bg-opacity-10 p-3 rounded-3 me-3">
                                <span style={{ fontSize: '24px' }}>📝</span>
                            </div>
                            <h5 className="mb-0 text-muted">Total Registrations</h5>
                        </div>
                        <h2 className="fw-bold mb-0">{report.totalRegistrations}</h2>
                        <small className="text-muted">Avg. {report.totalEvents > 0 ? (report.totalRegistrations / report.totalEvents).toFixed(1) : 0} per event</small>
                    </div>
                </div>
            </div>

            <div className="mt-5 card-box shadow-sm p-4 bg-white rounded-4 border-0" style={{ width: '100%', maxWidth: '600px', margin: '0' }}>
                <h5 className="mb-4 fw-bold">Download Analysis</h5>
                <p className="text-muted mb-4">Export detailed event participation summary report.</p>
                <div className="d-flex gap-2">
                    <button
                        className="btn btn-primary px-4 py-2 rounded-pill fw-semibold"
                        onClick={() => {
                            const departmentData = deptReport
                                .map(d => `${d.dept} - ${d.total} Registered - ${d.approved} Approved`)
                                .join("\n");

                            const topDept = deptReport.length > 0
                                ? deptReport.reduce((a, b) => a.approved > b.approved ? a : b)
                                : { dept: "N/A" };

                            const content = `
ADMIN EVENT ANALYSIS REPORT

Department Report:
${departmentData}

Overall Summary:
Total Events: ${report.totalEvents}
Total Registrations: ${report.totalRegistrations}

Top Performing Department: ${topDept.dept}

Generated on: ${new Date().toLocaleDateString()}
        `;

                            const blob = new Blob([content], { type: "text/plain" });

                            const link = document.createElement("a");
                            link.href = URL.createObjectURL(blob);
                            link.download = "Admin_Report.txt";
                            link.click();
                            alert("Report downloaded successfully 📄");
                        }}
                    >
                        ⬇ Download Report
                    </button>
                    {/* <button className="btn btn-outline-primary px-4 py-2 rounded-pill fw-semibold">
                        Export CSV
                    </button> */}
                </div>
            </div>
        </div >
    );

    return (
        <DashboardLayout
            title="🛠 Admin Panel"
            bgClass="bg-admin"
            links={links}
            activeView={activeView}
            setActiveView={setActiveView}
        >
            {activeView === 'manage' && renderManageUsers()}
            {activeView === 'events' && renderEvents()}
            {activeView === 'report' && renderReport()}
        </DashboardLayout>
    );
};

export default AdminDashboard;
