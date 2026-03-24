import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <nav className="navbar navbar-dark bg-dark sticky-footer">
            <div className="container flex-column flex-md-row text-center text-md-start">
                {/* College Name */}
                <span className="navbar-text fw-bold">
                    Anna University Regional Campus Madurai
                </span>

                {/* Links */}
                <ul className="navbar-nav flex-row gap-3 mt-2 mt-md-0">
                    <li className="nav-item">
                        <Link className="nav-link px-2" to="/about">About</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link px-2" to="/contact">Contact</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Footer;
