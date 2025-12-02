// import ProjectCard from './ProjectCard';
// import './Projects.css';

// const Projects = () => {
//   const projects = [
//     {
//       title: 'Cost Estimation Software',
//       client: 'ADA Company',
//       description: 'Enterprise solution for aerospace and precision engineering cost estimation, replacing manual Excel methods with automated, real-time cost calculations for milled, composite, and sheet metal components.',
//       features: [
//         'Automated cost estimation for complex manufacturing parts',
//         'Real-time cost adjustment and material optimization',
//         'Comparison of alternate manufacturing methods',
//         'Production planning and pricing optimization'
//       ],
//       technologies: ['React.js', 'FastAPI', 'PostgreSQL'],
//       github: 'https://github.com/chanduradha/ADA_COST_ESTIMATION_SOFTWARE/blob/ADA_DOCS/Cost%20Estimation%20Software%20Documentation1.pdf',
//       type: 'Client Project'
//     },
//     {
//       title: 'Smart Tool Holder Analyzer',
//       description: 'Real-time web application for analyzing cutting tool conditions through measurement of axial force, radial force, acceleration, torque, and bending moments.',
//       features: [
//         'Real-time data visualization and monitoring',
//         'Statistical analysis and dataset comparison',
//         'Local storage for historical data',
//         'Cutting tool wear detection and analysis'
//       ],
//       technologies: ['Vue.js', 'FastAPI', 'PostgreSQL', 'Real-time Sensors'],
//       github: 'https://github.com/chanduradha/documentation_STH/blob/master/Smart%20Tool%20Holder%20Analyzer%20Documentation%20cmti.pdf',
//       type: 'Industrial IoT'
//     },
//     {
//       title: 'Protocol Management Software',
//       description: 'Comprehensive solution for real-time data acquisition and storage from industrial machines using multiple industrial protocols with legacy system modernization.',
//       features: [
//         'Multi-protocol support: Modbus RTU/TCP, PROFINET, MQTT, CoAP, OPC UA',
//         'Real-time data acquisition from PLCs and energy meters',
//         'Legacy system conversion to OPC UA format',
//         'Secure communication pipelines and monitoring'
//       ],
//       technologies: ['React.js', 'FastAPI', 'PostgreSQL', 'Industrial Protocols'],
//       github: 'https://github.com/chanduradha/documentation_STH/blob/master/Protocol%20Management%20Software%20documentation%202.pdf',
//       type: 'Industrial Automation'
//     },
//     {
//       title: 'Smart Manufacturing Workshop (OEE)',
//       description: 'Overall Equipment Efficiency monitoring system measuring Availability, Performance, and Quality metrics for comprehensive manufacturing productivity insights.',
//       features: [
//         'Real-time OEE calculation and monitoring',
//         'CNC machine data acquisition via OPC UA',
//         'Performance optimization recommendations',
//         'Production efficiency analytics dashboard'
//       ],
//       technologies: ['Vue.js', 'FastAPI', 'PostgreSQL', 'OPC UA'],
//       github: 'https://github.com/chanduradha/OEE_Docs/blob/oeedocs/OEE_finaldoumentaion.pdf',
//       type: 'Lead Developer',
//       featured: true
//     }
//   ];

//   return (
//     <section id="projects" className="projects">
//       <div className="container">
//         <h2 className="section-title">Projects</h2>
//         <div className="projects-grid">
//           {projects.map((project, index) => (
//             <ProjectCard key={index} project={project} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;


import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Cost Estimation Software',
      client: 'ADA Company',
      description: 'Enterprise solution for aerospace and precision engineering cost estimation, replacing manual Excel methods with automated, real-time cost calculations for milled, composite, and sheet metal components.',
      features: [
        'Automated cost estimation for complex manufacturing parts',
        'Real-time cost adjustment and material optimization',
        'Comparison of alternate manufacturing methods',
        'Production planning and pricing optimization'
      ],
      technologies: ['React.js', 'FastAPI', 'PostgreSQL'],
      github: 'https://github.com/chanduradha/ADA_COST_ESTIMATION_SOFTWARE/blob/ADA_DOCS/Cost%20Estimation%20Software%20Documentation1.pdf',
      type: 'Client Project'
    },
    {
      title: 'Energy Meter Software',
      description: 'Comprehensive industrial monitoring system providing real-time visibility and historical analysis of energy consumption and electrical parameters across multiple industrial machines.',
      features: [
        'Real-time energy monitoring with circular gauge displays',
        'Power quality analysis for each phase (R, Y, B)',
        'Historical data analytics with customizable date ranges',
        'Multi-machine centralized dashboard management',
        'Data export and trend analysis for predictive maintenance'
      ],
      technologies: ['React.js', 'FastAPI', 'PostgreSQL', 'Energy Meters'],
      github: 'https://github.com/chanduradha/Smart_energy_meter_software/blob/smart-energy-metersoftware/ENERGY%20METER%20SOFTWARE%20DOCUMENTATION.pdf',
      type: 'Industrial Monitoring'
    },
    {
      title: 'Smart Tool Holder Analyzer',
      description: 'Real-time web application for analyzing cutting tool conditions through measurement of axial force, radial force, acceleration, torque, and bending moments.',
      features: [
        'Real-time data visualization and monitoring',
        'Statistical analysis and dataset comparison',
        'Local storage for historical data',
        'Cutting tool wear detection and analysis'
      ],
      technologies: ['Vue.js', 'FastAPI', 'PostgreSQL', 'Real-time Sensors'],
      github: 'https://github.com/chanduradha/documentation_STH/blob/master/Smart%20Tool%20Holder%20Analyzer%20Documentation%20cmti.pdf',
      type: 'Industrial IoT'
    },
    {
      title: 'Protocol Management Software',
      description: 'Comprehensive solution for real-time data acquisition and storage from industrial machines using multiple industrial protocols with legacy system modernization.',
      features: [
        'Multi-protocol support: Modbus RTU/TCP, PROFINET, MQTT, CoAP, OPC UA',
        'Real-time data acquisition from PLCs and energy meters',
        'Legacy system conversion to OPC UA format',
        'Secure communication pipelines and monitoring'
      ],
      technologies: ['React.js', 'FastAPI', 'PostgreSQL', 'Industrial Protocols'],
      github: 'https://github.com/chanduradha/documentation_STH/blob/master/Protocol%20Management%20Software%20documentation%202.pdf',
      type: 'Industrial Automation'
    },
    {
      title: 'Smart Manufacturing Workshop (OEE)',
      description: 'Overall Equipment Efficiency monitoring system measuring Availability, Performance, and Quality metrics for comprehensive manufacturing productivity insights.',
      features: [
        'Real-time OEE calculation and monitoring',
        'CNC machine data acquisition via OPC UA',
        'Performance optimization recommendations',
        'Production efficiency analytics dashboard'
      ],
      technologies: ['Vue.js', 'FastAPI', 'PostgreSQL', 'OPC UA'],
      github: 'https://github.com/chanduradha/OEE_Docs/blob/oeedocs/OEE_finaldoumentaion.pdf',
      type: 'Lead Developer'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;