import { useNavigate } from 'react-router-dom';
import './DashboardLayout.css';

const DashboardLayout = ({ title, bgClass, links, activeView, setActiveView, children }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            navigate('/');
        }
    };

    return (
        <div style={{ margin: 0, background: '#f4f6f9', fontFamily: "'Segoe UI', sans-serif" }}>
            {/* SIDEBAR */}
            <div className={`sidebar ${bgClass}`}>
                <h4>{title}</h4>
                {links.map((link) => (
                    <a
                        key={link.id}
                        onClick={() => setActiveView(link.id)}
                        className={activeView === link.id ? 'active' : ''}
                    >
                        {link.icon} {link.label}
                    </a>
                ))}
                <a onClick={handleLogout}>🚪 Logout</a>
            </div>

            {/* CONTENT */}
            <div className="content">
                {children}
            </div>
        </div>
    );
};

export default DashboardLayout;
