import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-text">
          <h1>
            Hi, I'm <span>Soham Gujare</span>
          </h1>
          <p className="subtitle">
            Frontend Developer • React Enthusiast • Problem Solver
          </p>
          <p className="description">
            Crafting premium digital experiences through clean and scalable frontend solutions.
            I specialize in building modern, responsive, and high-performance web applications
            with a strong focus on user experience and design precision.
          </p>
          <a href="/projects" className="btn">View My Work</a>
        </div>
      </div>
    </section>
  );
};

export default Home;
