import React from 'react';

const About = () => {
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4 text-center mb-4 mb-lg-0">
            <div
              className="profile-img"
              style={{
                backgroundImage: "url('/source/gio.jpg')", // from public folder
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                margin: '0 auto',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
              }}
            ></div>
          </div>
          <div className="col-lg-8">
            <h1 className="mb-4 display-2 fw-bold">
              <span style={{ color: 'white' }}>I am Gian Atienza</span>
            </h1>
            <p className="lead mb-4 fs-2">
              <span style={{ color: 'white' }}>I am a passionate</span>{' '}
              <strong style={{ color: '#dc143c' }}>Computer Science Student</strong>
            </p>
            <p className="mb-4 fs-4">
              <span style={{ color: 'white' }}>I aspire to be a UI/UX designer in the future.</span>
            </p>
            <div className="mt-5">
              <a
                href="#projects"
                className="btn btn-custom btn-lg"
                onClick={(e) => handleSmoothScroll(e, '#projects')}
              >
                <i className="fas fa-folder-open me-2" style={{ color: 'white' }}></i>
                <span style={{ color: 'white' }}>View My Projects</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
