import React, { useState } from 'react';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const projects = [
    {
      title: "The Sentinel",
      imageColor: "#2d8f47",
      summary: "Protecting Plants, Preserving Harvests.",
      details: {
        overview: <span className="text-white">"The Sentinel" is an application for agricultural sector which can analyze the images submitted by farmers through real-time tracking to detect possible signs of pests or diseases. Based on the analysis, the system will provide initial recommendations and alternative suggestions to address the identified issue.</span>,
        features:[
          <span className="text-white">Role-Based Log In and Sign Up</span>,
          <span className="text-white">Pest or Disease Identification</span>,
          <span className="text-white">Pest or Disease Dictionary</span>,
          <span className="text-white">Farmer's Accessible Features</span>,
          <span className="text-white">Agriculturist's Verification and Recommendation</span>,
          <span className="text-white">Admin's Approval</span>,
          <span className="text-white">Push Notifications</span>
        ],
        link: "https://www.figma.com/design/Tp6I8fBw0lEts9CKar4d5r/softeng?node-id=0-1&p=f&t=itr5XFXsyAk241wh-0"
      }
    },
    {
      title: "Go Fast",
      imageColor: "#4285f4",
      summary: "Your Shortcut to Getting There.",
      details: {
        overview: <span className="text-white">Go Fast is your all-in-one solution for getting things done at lightning speed. Whether it's reaching your destination, completing tasks, or connecting with what matters, Go Fast keeps you moving without the wait. Stay ahead, stay fast.</span>,
        features:[
          <span className="text-white">Real-Time GPS Navigation</span>,
          <span className="text-white">Live Traffic and Road Condition Updates</span>,
          <span className="text-white">Voice-Guided Turn-by-Turn Directions</span>,
          <span className="text-white">Incident and Hazard Reporting</span>,
          <span className="text-white">Route Optimization with Alternate Paths</span>,
          <span className="text-white">Speed Limit and Camera Alerts</span>,
          <span className="text-white">Offline Map Access</span>,
          <span className="text-white">Push Notifications for Traffic Alerts</span>
          
        ],
        link: "https://www.figma.com/design/Qt1PYpXjLvT0aUQxfaq52L/TEAM-TRALALA?node-id=101-12&t=vm2dK34XtRgLDjif-0"
      }
    },
    {
      title: "Let's Budget",
      imageColor: "#e91e63",
      summary: "Your Money, Your Plan.",
      details: {
        overview: <span className="text-white">Go Budget is a simple and smart personal finance app designed to help you take control of your money. Track your income, expenses, and savings in one place while setting budgets that fit your lifestyle. Whether you're saving for a goal or managing day-to-day spending, Go Budget keeps you on track and in control.</span>,
        features:[
          <span className="text-white">Easy Income and Expense Tracking</span>,
          <span className="text-white">Customizable Budget Categories</span>,
          <span className="text-white">Savings Goal Management</span>,
          <span className="text-white">Real-Time Balance Updates</span>,
          <span className="text-white">Monthly and Weekly Spending Reports</span>,
          <span className="text-white">Expense History and Search</span>,
          <span className="text-white">Data Backup and Restore</span>,
          <span className="text-white">•Push Notifications for Budget Reminders</span>
        ],
        link: "https://www.figma.com/design/yH2Q3ozQ7w4zHdGoGeMsbZ/GT2C_ATIENZA-MENDOZA?node-id=0-1&p=f&t=Tkk7zSsZHRkf2IfQ-0"
      }
    }
  ];

  const changeBackground = (projectIndex) => {
    const projectsSection = document.getElementById('projects');
    const themes = ['green-theme', 'blue-theme', 'pink-theme'];

    // Remove all existing theme classes
    themes.forEach(theme => projectsSection.classList.remove(theme));

    // Add the new theme class based on project index
    if (projectIndex < themes.length) {
      projectsSection.classList.add(themes[projectIndex]);
    }

    // Add visual feedback for clicked title
    const projectTitles = document.querySelectorAll('.project-title');
    projectTitles.forEach((title, index) => {
      if (index === projectIndex) {
        title.style.color = '#dc143c';
        title.style.textShadow = '0 0 10px rgba(220, 20, 60, 0.7)';
      } else {
        title.style.color = 'var(--text-primary)';
        title.style.textShadow = 'none';
      }
    });
  };

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title" style={{ color: 'white' }}>My Projects</h2>
        <div className="row">
          {projects.map((project, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div className="project-card">
                <div 
                  className="w-100" 
                  style={{ 
                    height: '250px', 
                    backgroundColor: project.imageColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'white'
                  }}
                >
                  {project.title}
                </div>
                <div className="p-4">
                  <h5 
                    className="mb-3 project-title" 
                    onClick={() => changeBackground(index)}
                    style={{ cursor: 'pointer' }}
                  >
                    {project.title}
                  </h5>
                  <p className="mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {project.summary}
                  </p>
                  <button 
                    className="btn btn-custom" 
                    onClick={() => handleViewDetails(project)}
                  >
                     <span style={{ color: 'white' }}>View Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={handleCloseModal} 
        />
      )}
    </section>
  );
};

export default Projects;