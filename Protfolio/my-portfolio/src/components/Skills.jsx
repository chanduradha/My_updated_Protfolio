import { FaReact, FaVuejs, FaPython, FaDocker, FaAws, FaDatabase, FaJava } from 'react-icons/fa';
import { SiFastapi, SiPostgresql, SiJavascript, SiHtml5 } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: <FaReact /> },
        { name: 'Vue.js', icon: <FaVuejs /> },
        { name: 'JavaScript', icon: <SiJavascript /> },
        { name: 'HTML5', icon: <SiHtml5 /> }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Python FastAPI', icon: <SiFastapi /> },
        { name: 'PostgreSQL', icon: <SiPostgresql /> },
        { name: 'Java (OOP)', icon: <FaJava /> }
      ]
    },
    {
      title: 'DevOps & Cloud',
      skills: [
        { name: 'Docker', icon: <FaDocker /> },
        { name: 'AWS (EC2, S3, LB)', icon: <FaAws /> }
      ]
    },
    {
      title: 'Industrial Protocols',
      skills: [
        { name: 'Modbus TCP/IP' },
        { name: 'Modbus RS485' },
        { name: 'PROFINET' },
        { name: 'OPC UA' },
        { name: 'MQTT' },
        { name: 'CoAP' }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    {skill.icon && <span className="skill-icon">{skill.icon}</span>}
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;