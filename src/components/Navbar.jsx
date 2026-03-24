import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm fixed-top">
            <div className="container">
                {/* Brand */}
                <Link className="navbar-brand fw-bold" to="/">
                    <span className="text-warning">College</span>Events
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collegeNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Menu */}
                <div className="collapse navbar-collapse" id="collegeNavbar">
                    <ul className="navbar-nav ms-auto align-items-lg-center">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link active" to="/events">Events</Link>
                        </li>

                        {/* LOGIN DROPDOWN */}
                        <li className="dropdown nav-item ms-lg-3">
                            <button
                                className="btn btn-outline-light btn-sm px-3 dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                            >
                                Login
                            </button>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/student">Student Login</Link></li>
                                <li><Link className="dropdown-item" to="/faculty">Faculty Login</Link></li>
                                <li><Link className="dropdown-item" to="/admin">Admin Login</Link></li>
                            </ul>
                        </li>


                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
