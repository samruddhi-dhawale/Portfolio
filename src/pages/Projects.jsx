import React from 'react';
import './Projects.css';

const Projects = () => {
  return (
    <section className="projects">
      <h2>My Work</h2>
      <div className="project-list">
        <div className="project-card">
          <h3>Online Book Store</h3>
          <ul>
            <li>Developed a dynamic and interactive front-end, ensuring smooth navigation, responsive design, and optimized rendering for enhanced user experience.</li>
            <li>Implemented features like search, filter, and book categorization for better usability and quick access to desired books.</li>
            </ul>
        </div>
        <div className="project-card">
          <h3>Task Manager</h3>
          <ul>
            <li>Developed a responsive task management web application using HTML, CSS, and JavaScript.</li>
            <li>Implemented features to add, delete, and mark tasks as completed using DOM manipulation.</li>
          </ul>
        </div>
        <div className="project-card">
          <h3>Hotel Management System</h3>
          <ul>
            <li>Designed a basic hotel management user interface using HTML, CSS, and JavaScript.</li>
            <li>Created pages for room listing, booking form, and customer details.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;
