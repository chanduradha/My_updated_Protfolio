// import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
// import './Hero.css';
// import profileImage from '../assets/profile1.png';

// const Hero = () => {
//   return (
//     <section id="home" className="hero">
//       <div className="hero-container">
//         <div className="hero-content">
//           <div className="hero-text">
//             <p className="hero-greeting">Hi, I'm</p>
//             <h1 className="hero-name">Lakshmi N</h1>
//             <h2 className="hero-title">Full Stack Developer</h2>
//             <p className="hero-description">
//               I specialize in building industrial IoT web applications using React.js, Vue.js, FastAPI, 
//               and PostgreSQL. Passionate about creating real-time data visualization solutions for 
//               smart manufacturing and Industry 4.0.
//             </p>
//             <div className="hero-buttons">
//               <a href="#projects" className="btn btn-primary">View Projects</a>
//               <a href="#contact" className="btn btn-secondary">Contact Me</a>
//             </div>
//             <div className="hero-social">
//               <a href="https://github.com/chanduradha" target="_blank" rel="noopener noreferrer">
//                 <FaGithub />
//               </a>
//               <a href="mailto:lakshmichandana02@gmail.com">
//                 <FaEnvelope />
//               </a>
//             </div>
//           </div>
//           <div className="hero-image">
//             <div className="image-wrapper">
//               <div className="image-bg"></div>
//               <img src={profileImage} alt="Lakshmi N" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;


import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Hero.css';
import profileImage from '../assets/profile1.png';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hi, I'm</p>
            <h1 className="hero-name">Lakshmi N</h1>
            <h2 className="hero-title">Full Stack Developer</h2>
            <p className="hero-description">
              I specialize in building industrial IoT web applications using React.js, Vue.js, FastAPI, 
              and PostgreSQL. Passionate about creating real-time data visualization solutions for 
              smart manufacturing and Industry 4.0.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View Projects</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
            <div className="hero-social">
              <a href="https://github.com/chanduradha" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/lakshmi-n-83a89b240/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              {/* <a href="mailto:lakshmichandana02@gmail.com">
                <FaEnvelope />
              </a> */}
            </div>
          </div>
          <div className="hero-image">
            <div className="image-wrapper">
              <div className="image-bg"></div>
              <img src={profileImage} alt="Lakshmi N" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;