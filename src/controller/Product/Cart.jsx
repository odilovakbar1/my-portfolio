

import React from 'react';
import olcha from "../../assets/olcha.png";
import './cart.css';

const projects = [
  {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution built with React.js featuring payment integration. This is my first full-stack platform.",
    technologies: ["React.js", "Node.js"],
    image: olcha,
    link: "#",
  },
  {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution built with React.js featuring payment integration. This is my first full-stack platform.",
    technologies: ["React.js", "Node.js"],
    image: olcha,
    link: "#",
  },
    {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution built with React.js featuring payment integration. This is my first full-stack platform.",
    technologies: ["React.js", "Node.js"],
    image: olcha,
    link: "#",
  },
    {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution built with React.js featuring payment integration. This is my first full-stack platform.",
    technologies: ["React.js", "Node.js"],
    image: olcha,
    link: "#",
  },
    {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution built with React.js featuring payment integration. This is my first full-stack platform.",
    technologies: ["React.js", "Node.js"],
    image: olcha,
    link: "#",
  },
    {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution built with React.js featuring payment integration. This is my first full-stack platform.",
    technologies: ["React.js", "Node.js"],
    image: olcha,
    link: "#",
  },
];

const Cart = () => {
  return (
    <div className="cart-main">
      <center><h1>Featured Projects</h1></center>

      <p>
        Here are some of my recent projects that showcase my skills and experience
        in building modern web applications.
      </p>

      <div className="cart">
        {projects.map((project, index) => (
          <div className="cart-product" key={index}>
            <img src={project.image} alt={`${project.title} screenshot`} />
            <h1>{project.title}</h1>
            <p>{project.description}</p>

            <div className="web">
              {project.technologies.map((tech, i) => (
                <button key={i}>{tech}</button>
              ))}
            </div>

            <button onClick={() => window.open(project.link, '_blank')}>Live Demo</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;
