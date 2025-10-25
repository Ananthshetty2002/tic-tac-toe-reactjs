import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import './Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <motion.img
            src="/storybook-logo.svg"
            alt="Storybook"
            className="logo"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          />
          
          <button
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <HiX /> : <HiMenu />}
          </button>

          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  className="mobile-menu"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <NavLinks />
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="desktop-menu">
              <NavLinks />
            </div>
          </div>
        </div>

        <div className="navbar-right">
          <motion.a
            href="https://github.com/storybookjs"
            className="github-link"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <img src="/github.svg" alt="GitHub" />
          </motion.a>
          <motion.button
            className="get-started-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get started
          </motion.button>
        </div>
      </div>
    </nav>
  );
}

function NavLinks() {
  return (
    <>
      <motion.a href="#docs" whileHover={{ scale: 1.1 }}>Docs</motion.a>
      <motion.a href="#showcase" whileHover={{ scale: 1.1 }}>Showcase</motion.a>
      <motion.a href="#blog" whileHover={{ scale: 1.1 }}>Blog</motion.a>
      <motion.a href="#community" whileHover={{ scale: 1.1 }}>Community</motion.a>
      <motion.a href="#addons" whileHover={{ scale: 1.1 }}>Addons</motion.a>
    </>
  );
}