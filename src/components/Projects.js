import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiPenTool, FiMonitor } from 'react-icons/fi';
import ScrollGrid from './ScrollGrid';
import FlickerText from './FlickerText';
import './Projects.css';

const categories = [
  { label: 'Front-end Development', icon: <FiCode /> },
  { label: 'UI/UX Design', icon: <FiPenTool /> },
  { label: 'Full-stack Development', icon: <FiMonitor /> },
];



const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.15 });

  return (
    <section className="projects" id="projects" ref={ref}>
      <ScrollGrid fadeVariant="fade-bottom-left" />

      {/* Background watermark */}
      

      <div className="container">
        <div className="projects-split">
          {/* Left Side - Title & Info */}
          <motion.div
            className="projects-left"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0.3, x: -20 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="projects-massive-title">
              <FlickerText text="PROJECTS" isInView={isInView} />
            </h2>

            <div className="projects-categories">
              {categories.map((cat, i) => (
                <motion.div
                  className="project-category-tag"
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 15 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </motion.div>
              ))}
            </div>

            <p className="projects-intro">
              This section highlights my creative web development and collaboration
              projects. In these, I take on multiple roles: Front-end Developer, UI/UX
              and Graphic Designer to deliver high-quality websites and web applications.
            </p>

            <div className="projects-actions">
              <a
                href="https://github.com/emarcj0-debug?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary clickable"
              >
                View all
                <FiExternalLink />
              </a>
              <a
                href="https://github.com/emarcj0-debug"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline clickable"
              >
                View on GitHub
                <FiGithub />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
