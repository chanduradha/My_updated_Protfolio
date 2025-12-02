import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <div className={`project-card ${project.featured ? 'featured' : ''}`}>
      {project.featured && <div className="featured-badge">Featured</div>}
      
      <div className="project-header">
        <h3 className="project-title">{project.title}</h3>
        {project.client && <span className="project-client">Client: {project.client}</span>}
        <span className="project-type">{project.type}</span>
      </div>

      <p className="project-description">{project.description}</p>

      <div className="project-features">
        <h4>Key Features:</h4>
        <ul>
          {project.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="project-tech">
        {project.technologies.map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
      </div>

      <div className="project-links">
        <a 
          href={project.github} 
          target="_blank" 
          rel="noopener noreferrer"
          className="project-link"
        >
          <FaGithub /> Documentation
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;