import { FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-social">
          <a href="https://github.com/chanduradha" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="mailto:lakshmichandana02@gmail.com">
            <FaEnvelope />
          </a>
        </div>
        <p className="footer-text">
          Designed & Built by Lakshmi N with <FaHeart className="heart-icon" />
        </p>
        <p className="footer-copyright">
          © {currentYear} Lakshmi N. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;