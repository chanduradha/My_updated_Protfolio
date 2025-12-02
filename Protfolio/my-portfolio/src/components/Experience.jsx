import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <div className="experience-content">
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Full Stack Developer</h3>
                  <span className="timeline-date">June 2023 - Present (2.5 years)</span>
                </div>
                <h4 className="company-name">
                  CMTI - Central Manufacturing Technology Institute
                </h4>
                <p className="company-description">
                  (An autonomous R&D Institute under Ministry of Heavy Industries, Govt. of India)
                </p>
                <ul className="experience-highlights">
                  <li>
                    Spearheaded multiple real-time industrial projects including Smart Tool Holder 
                    Analyzer Software, Protocol Management Software, and Smart Manufacturing Workshop 
                    (OEE Monitoring)
                  </li>
                  <li>
                    Developed web applications using <strong>Vue.js</strong>, <strong>React.js</strong>, 
                    and <strong>FastAPI</strong> for real-time data acquisition, visualization, and 
                    analysis from CNC machines, PLCs, and energy meters
                  </li>
                  <li>
                    Implemented industrial communication protocols including <strong>Modbus</strong>, 
                    <strong>PROFINET</strong>, and <strong>OPC UA</strong> for seamless data integration
                  </li>
                  <li>
                    Optimized manufacturing efficiency through smart monitoring solutions and modernized 
                    legacy systems for industrial automation and IIoT integration
                  </li>
                  <li>
                    Led the development of OEE (Overall Equipment Efficiency) monitoring system, 
                    measuring Availability, Performance, and Quality metrics for comprehensive 
                    equipment productivity insights
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="education-section">
            <h3 className="subsection-title">Education</h3>
            <div className="education-grid">
              <div className="education-card">
                <h4>Bachelor of Computer Application (BCA)</h4>
                <p className="institution">RPA First Grade College</p>
                <p className="year">2022 • CGPA: 76%</p>
              </div>
              <div className="education-card">
                <h4>Senior Secondary (PCMB)</h4>
                <p className="institution">BGS PU College</p>
                <p className="year">2019 • 81%</p>
              </div>
              <div className="education-card">
                <h4>Secondary School (SSLC)</h4>
                <p className="institution">Sri Janavardhaka Primary & High School</p>
                <p className="year">2017 • 87%</p>
              </div>
            </div>
          </div>

          <div className="certifications">
            <h3 className="subsection-title">Certifications</h3>
            <div className="cert-item">
              <span className="cert-icon">🎓</span>
              <span>Java Full Stack Development and DevOps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;