import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section id="contact">
      <div className="container contact-container">
        <h2 className="section-title text-white text-center">Contact Me</h2>
        <div className="contact-sections">
          <div className="contact-info">
            <div>
              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="fas fa-envelope text-white fa-lg"></i>
                </div>
                <h4 className="text-white mb-2">Email Me</h4>
                <p className="text-white-50 mb-0">gian_carlo_atienza@dlsl.edu.ph</p>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="fas fa-phone text-white fa-lg"></i>
                </div>
                <h4 className="text-white mb-2">Call On</h4>
                <p className="text-white-50 mb-0">+976 554 8012</p>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt text-white fa-lg"></i>
                </div>
                <h4 className="text-white mb-2">Find Me</h4>
                <p className="text-white-50 mb-0">San Pablo City, Laguna</p>
              </div>
            </div>
            <div className="social-links">
              <h4 className="text-white mb-3">Follow Me</h4>
              <div className="d-flex gap-3">
                <a href="https://www.facebook.com/gian.atienza.160957/" className="text-white fs-4">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://www.instagram.com/gioqtie?igsh=cXlzdnNxMm5pdjNh&utm_source=ig_contact_invite" className="text-white fs-4">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://open.spotify.com/user/9z8muu24hmx2eg2phmbyk939m?si=NAH9l4PJQ9GH7_ZZdstp7w" className="text-white fs-4">
                  <i className="fab fa-spotify"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <div className="text-center mb-4">
              <h3 className="text-white mb-4" style={{ fontSize: '1.8rem', fontWeight: '600' }}>Send Me a Message</h3>
              <div style={{ width: '80px', height: '3px', background: 'linear-gradient(135deg, #8b1538 0%, #dc143c 100%)', margin: '0 auto', borderRadius: '2px' }}></div>
            </div>
            <form onSubmit={handleSubmit} className="flex-grow-1 d-flex flex-column justify-content-center">
              <div className="row mb-4">
                <div className="col-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    style={{ height: '55px', fontSize: '1rem' }}
                  />
                </div>
                <div className="col-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    style={{ height: '55px', fontSize: '1rem' }}
                  />
                </div>
              </div>
              <div className="mb-4">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={{ height: '55px', fontSize: '1rem' }}
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  style={{ height: '55px', fontSize: '1rem' }}
                />
              </div>
              <div className="mb-4 flex-grow-1">
                <textarea
                  className="form-control h-100"
                  placeholder="Your Message..."
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  style={{ minHeight: '120px', fontSize: '1rem', resize: 'none' }}
                ></textarea>
              </div>
              <div className="text-center mt-auto">
                <button type="submit" className="btn btn-custom btn-lg w-100" style={{ height: '60px', fontSize: '1.1rem' }}>
                  <i className="fas fa-paper-plane me-2" style={{ color: 'white' }}></i>
                  <span style={{ color: 'white', fontWeight: '600' }}>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;