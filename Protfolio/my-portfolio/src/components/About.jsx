import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a <span className="highlight">Full Stack Developer</span> with a Bachelor's degree in 
              Computer Science Application (BCA). I have 2.5 years of experience working at 
              <span className="highlight"> CMTI (Central Manufacturing Technology Institute)</span>, 
              an autonomous R&D Institute under the Ministry of Heavy Industries, Govt. of India.
            </p>
            <p>
              My expertise lies in developing <span className="highlight">Industrial IoT web applications</span> 
              that bridge the gap between manufacturing equipment and modern web technologies. I specialize 
              in real-time data acquisition, visualization, and analysis from CNC machines, PLCs, and energy 
              meters using industrial protocols like Modbus, PROFINET, and OPC UA.
            </p>
            <p>
              I'm passionate about <span className="highlight">Smart Manufacturing</span> and Industry 4.0 
              technologies, with hands-on experience in optimizing manufacturing efficiency, equipment 
              monitoring, and modernizing legacy systems for seamless industrial automation.
            </p>
            <div className="about-info">
              <div className="info-item">
                <span className="info-label">Email:</span>
                <a href="mailto:lakshmichandana02@gmail.com">lakshmichandana02@gmail.com</a>
              </div>
              <div className="info-item">
                <span className="info-label">Languages:</span>
                <span>Kannada, English, Telugu</span>
              </div>
              <div className="info-item">
                <span className="info-label">Portfolio:</span>
                <a href="https://mynewprotfolio1.netlify.app/" target="_blank" rel="noopener noreferrer">
                  View Previous Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;