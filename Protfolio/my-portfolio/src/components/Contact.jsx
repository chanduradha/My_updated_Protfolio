// import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
// import './Contact.css';

// const Contact = () => {
//   return (
//     <section id="contact" className="contact">
//       <div className="container">
//         <h2 className="section-title">Get In Touch</h2>
//         <div className="contact-content">
//           <div className="contact-text">
//             <p>
//               I'm currently open to new opportunities and exciting projects in the field of 
//               Industrial IoT, Smart Manufacturing, and Full Stack Development. Whether you have 
//               a question or just want to say hi, feel free to reach out!
//             </p>
//           </div>

//           <div className="contact-info">
//             <div className="contact-item">
//               <FaEnvelope className="contact-icon" />
//               <div>
//                 <h3>Email</h3>
//                 <a href="mailto:lakshmichandana02@gmail.com">lakshmichandana02@gmail.com</a>
//               </div>
//             </div>

//             <div className="contact-item">
//               <FaMapMarkerAlt className="contact-icon" />
//               <div>
//                 <h3>Location</h3>
//                 <p>Bengaluru, Karnataka, India</p>
//               </div>
//             </div>

//             <div className="contact-item">
//               <FaGithub className="contact-icon" />
//               <div>
//                 <h3>GitHub</h3>
//                 <a href="https://github.com/chanduradha" target="_blank" rel="noopener noreferrer">
//                   github.com/chanduradha
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="contact-cta">
//             <a href="mailto:lakshmichandana02@gmail.com" className="btn btn-primary">
//               Send Me an Email
//             </a>
//             <a href="https://github.com/chanduradha" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
//               View GitHub Profile
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;




import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-text">
            <p>
              I'm currently open to new opportunities and exciting projects in the field of 
              Industrial IoT, Smart Manufacturing, and Full Stack Development. Whether you have 
              a question or just want to say hi, feel free to reach out!
            </p>
          </div>

          <div className="contact-info">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <h3>Email</h3>
                <a href="mailto:lakshmichandana02@gmail.com">lakshmichandana02@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h3>Location</h3>
                <p>Bengaluru, Karnataka, India</p>
              </div>
            </div>

            <div className="contact-item">
              <FaGithub className="contact-icon" />
              <div>
                <h3>GitHub</h3>
                <a href="https://github.com/chanduradha" target="_blank" rel="noopener noreferrer">
                  github.com/chanduradha
                </a>
              </div>
            </div>

            <div className="contact-item">
              <FaLinkedin className="contact-icon" />
              <div>
                <h3>LinkedIn</h3>
                <a href="https://www.linkedin.com/in/lakshmi-n-83a89b240/" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/lakshmi-n
                </a>
              </div>
            </div>
          </div>

          <div className="contact-cta">
            <a href="mailto:lakshmichandana02@gmail.com" className="btn btn-primary">
              Send Me an Email
            </a>
            <a href="https://www.linkedin.com/in/lakshmi-n-83a89b240/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Connect on LinkedIn
            </a>
            <a href="https://github.com/chanduradha" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              View GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;