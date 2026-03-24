import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AuthForm from '../components/AuthForm';

const Home = () => {
    const navigate = useNavigate();
    const [view, setView] = useState('hero'); // 'hero', 'roleSelection'

    useEffect(() => {
        if (view === 'hero') {
            document.body.classList.add('v');
        } else {
            document.body.classList.remove('v');
        }
        return () => document.body.classList.remove('v');
    }, [view]);

    const handleRegisterClick = () => {
        setView('roleSelection');
    };

    const handleRoleSelect = (role) => {
        if (role === 'student') navigate('/stusign');
        else if (role === 'faculty') navigate('/facsign');
        else if (role === 'admin') navigate('/adsign');
    };

    return (
        <div className="pb-5">
            <h1 className="page-heading text-center">COLLEGE EVENT MANAGEMENT SYSTEM</h1>

            <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="https://www.cube3events.com/images/college-event.jpg" className="d-block w-100" alt="Event 1" />
                    </div>
                    <div className="carousel-item">
                        <img src="https://5.imimg.com/data5/SELLER/Default/2024/1/379691583/PL/XT/LD/202238679/stage-show-services.png" className="d-block w-100" alt="Event 2" />
                    </div>
                    <div className="carousel-item">
                        <img src="https://5.imimg.com/data5/SELLER/Default/2024/5/422758826/FJ/TB/BA/187159184/college-event-management-services.jpeg" className="d-block w-100" alt="Event 3" />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            <section className="hero-section text-center">
                <div className="container" style={{ minHeight: '300px' }}>
                    {view === 'hero' && (
                        <>
                            <h1 className="fw-bold text-primary">
                                Welcome to College Event portal
                            </h1>
                            <p className="text-muted mb-4">
                                Manage • Participate • Celebrate Events Easily
                            </p>

                            <div className="d-flex justify-content-center gap-3">
                                <button onClick={handleRegisterClick} className="btn btn-outline-primary btn-lg px-5">
                                    Register Now
                                </button>
                            </div>
                        </>
                    )}

                    {view === 'roleSelection' && (
                        <div className="role-selection py-4">
                            <h2 className="mb-4">Select Your Role</h2>
                            <div className="d-flex justify-content-center gap-3 flex-wrap">
                                <button onClick={() => handleRoleSelect('student')} className="btn btn-primary btn-lg px-4">Student</button>
                                <button onClick={() => handleRoleSelect('faculty')} className="btn btn-secondary btn-lg px-4">Faculty</button>
                                <button onClick={() => handleRoleSelect('admin')} className="btn btn-info btn-lg px-4 text-white">Admin</button>
                            </div>
                            <button onClick={() => setView('hero')} className="btn btn-link mt-3">Back</button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
