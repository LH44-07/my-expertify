import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { FaLinkedinIn, FaInstagram, FaXTwitter } from 'react-icons/fa6'
import logo from '../assets/logo.png'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link to="/" className="logo" aria-label="My Expertify home">
            <img src={logo} alt="My Expertify" />
          </Link>
          <p>
            Helping people find the right expertise and guidance. From career advice to project
            support, connect with someone who can help.
          </p>
          <Link to="/contact" className="btn btn-primary footer-btn">
            Talk to Us <FiArrowRight />
          </Link>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <Link to="/experts">Find Experts</Link>
          <Link to="/work">Find Work</Link>
          <Link to="/post-project">Post a Project</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/how-it-works">How It Works</Link>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <Link to="/services/career-guidance">Career Guidance</Link>
          <Link to="/services/expert-consultation">Expert Consultation</Link>
          <Link to="/services/skill-development">Skill Development</Link>
          <Link to="/services/project-support">Project Support</Link>
          <Link to="/services/resume-interview">Resume &amp; Interview Prep</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Log In</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <div className="socials">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
            <FaXTwitter />
          </a>
        </div>
        <p>© 2026 My Expertify. All rights reserved. · India</p>
      </div>
    </footer>
  )
}

export default Footer
