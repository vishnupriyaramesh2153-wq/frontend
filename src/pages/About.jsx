import { Link } from 'react-router-dom';

const About = () => {
    return (
        <>
            {/* ===== BANNER ===== */}
            <div className="about-banner" style={{ marginTop: '55px' }}>
                <div className="college-logo">
                    <img src="https://www.autmdu.in/assets/clg%20logo-CVxh3a7V.png" alt="Logo" />
                </div>
                <h1>About Our Campus</h1>
            </div>

            {/* ===== CONTENT ===== */}
            <div className="container mb-5" style={{ paddingBottom: '50px' }}>
                <div className="card shadow-lg p-4 about-card">
                    <div className="row align-items-center mb-4">
                        <div className="col-md-5 mb-3 mb-md-0">
                            <img
                                src="https://www.collegebatch.com/static/clg-gallery/anna-university-of-technology-madurai-263073.webp"
                                className="img-fluid college-img"
                                alt="College"
                            />
                        </div>

                        <div className="col-md-7">
                            <h3 className="text-primary">
                                Anna University Regional Campus Madurai
                            </h3>
                            <p>
                                Anna University Regional Campus Madurai (AURCM) is one of the regional
                                campuses of Anna University, Chennai. It was established to provide
                                quality technical education to students from southern districts of
                                Tamil Nadu.
                            </p>
                            <p>
                                The campus is located at <b>Keelakuilkudi, Madurai District</b> and
                                plays a major role in engineering education and research.
                            </p>
                        </div>
                    </div>

                    <hr />

                    <h5 className="section-title">Academic Excellence</h5>
                    <p>
                        Focused on innovation, research and industry-ready education.
                    </p>

                    <h5 className="section-title">Campus Facilities</h5>
                    <ul>
                        <li>Well-equipped laboratories</li>
                        <li>Central Library</li>
                        <li>Smart classrooms</li>
                        <li>Hostel & sports facilities</li>
                    </ul>

                    <h5 className="section-title">Vision</h5>
                    <p>
                        To emerge as a center of excellence in technical education and research.
                    </p>

                    <div className="text-center mt-4">
                        <Link to="/" className="btn btn-primary px-4">
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default About;
