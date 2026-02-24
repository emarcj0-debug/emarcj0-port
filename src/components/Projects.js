import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiPenTool, FiMonitor, FiX, FiArrowRight } from 'react-icons/fi';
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
  const [showPrompt, setShowPrompt] = useState(false);

  const handleViewAll = (e) => {
    e.preventDefault();
    setShowPrompt(true);
  };

  const handleRedirect = () => {
    window.open('https://jay-marc-merilo-portfolio1.netlify.app/portfolio/', '_blank');
    setShowPrompt(false);
  };

  return (
    <section className="projects" id="projects" ref={ref}>
      <ScrollGrid fadeVariant="fade-bottom-left" />

      {/* Prompt Modal */}
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            className="prompt-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setShowPrompt(false)}
          >
            <motion.div
              className="prompt-modal glass"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="prompt-close clickable" onClick={() => setShowPrompt(false)}>
                <FiX />
              </button>
              <div className="prompt-icon">
                <FiExternalLink />
              </div>
              <h3 className="prompt-title">Heads Up!</h3>
              <p className="prompt-message">
                The <strong>View All Projects</strong> page is still in progress. You will be
                redirected to the old portfolio with the projects.
              </p>
              <div className="prompt-actions">
                <button className="btn-primary clickable" onClick={handleRedirect}>
                  Continue
                  <FiArrowRight />
                </button>
                <button className="btn-outline clickable" onClick={() => setShowPrompt(false)}>
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
              <button
                onClick={handleViewAll}
                className="btn-primary clickable"
              >
                View all
                <FiExternalLink />
              </button>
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
