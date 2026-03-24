import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        setError('');
    };

    const validateForm = (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            setError('Please fill all required fields');
            return;
        }
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div style={{ paddingBottom: '50px' }}>
            <div className="banner">
                <img src="https://www.autmdu.in/assets/clg%20logo-CVxh3a7V.png" alt="Anna University Logo" />
                <h1>Anna University Regional Campus, Madurai</h1>
                <p>College Event Management System</p>
            </div>

            <div className="contact-container">
                <h2 className="text-center mt-4">CONTACT US</h2>
                
                <div className="contact-box">
                    {/* Contact Info */}
                    <div className="contact-info">
                        <h3 className="mb-3">College Address</h3>
                        <p className="mb-2">
                            Kanyakumari National Highway,<br />
                            Keelakuilkudi,<br />
                            Madurai – 625019
                        </p>

                        <p className="mb-2"><strong>Phone:</strong><br />
                            0452-2555503 / 2555526 / 2555544
                        </p>

                        <p className="mb-2"><strong>Email:</strong><br />
                            contactaurcm@gmail.com
                        </p>

                        <p className="mb-2"><strong>Office Hours:</strong><br />
                            Mon – Fri (9:00 AM – 5:00 PM)
                        </p>
                    </div>
                    <div className="contact-form">
        <h3 className="mb-3">Campus View</h3>
        <img
            src="https://www.collegebatch.com/static/clg-gallery/anna-university-of-technology-madurai-263073.webp"
            alt="Anna University Campus"
            className="img-fluid rounded shadow"
            style={{ width: '100%', height: '300px', objectFit: 'cover' }}
        />
    </div>

</div>

                        

                {/* Event Coordinator */}
                <div className="coordinator card p-3 mt-4 shadow-sm">
                    <h3 className="text-primary mb-2">Event Coordinator</h3>
                    <p className="mb-1"><strong>Name:</strong> Event Coordinator – AURCM</p>
                    <p className="mb-1"><strong>Phone:</strong> +91 9843980023</p>
                    <p className="mb-1"><strong>Email:</strong> events.aurcm@gmail.com</p>
                </div>

                {/* Google Map */}
                <div className="map card p-3 mt-4 shadow-sm">
                    <h3 className="text-primary mb-2">Our Location</h3>
                    <iframe
                        src="https://www.google.com/maps?q=Anna%20University%20Regional%20Campus%20Madurai&output=embed"
                        allowFullScreen="" loading="lazy" width="100%" height="300" style={{ border: 0 }}
                        title="Google Map"
                    >
                    </iframe>
                </div>
            </div>
        </div>
    );
};

export default Contact;
