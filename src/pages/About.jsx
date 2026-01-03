import React from "react";
import "./About.css";

const skills = ["React", "JavaScript", "HTML", "CSS", "Tailwind", "Node.js"];

const timeline = [
  { year: "2023", event: "Started my journey in Web Development" },
  { year: "2024", event: "Built my first React portfolio" },
  { year: "2025", event: "Worked on freelance projects & internships" },
];

const About = () => {
  return (
    <section className="about">
      <h2>About Me</h2>
      <p>
        I am Soham Gujare, a passionate frontend developer who loves creating
        interactive and responsive web applications. I enjoy transforming ideas
        into reality with clean code and modern UI/UX design.
      </p>

      {/* Skills Section */}
      <div className="skills">
        <h3>My Skills</h3>
        <div className="skill-cards">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="timeline">
        <h3>My Journey</h3>
        <div className="timeline-cards">
          {timeline.map((item, index) => (
            <div key={index} className="timeline-card">
              <span className="year">{item.year}</span>
              <p>{item.event}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
