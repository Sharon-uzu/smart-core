import React from 'react';
import { 
  FaCloud, 
  FaShieldAlt, 
  FaCode, 
  FaChartLine, 
  FaMobileAlt, 
  FaRobot 
} from 'react-icons/fa';

const Services = () => {
  const serviceData = [
    {
      id: 1,
      icon: <FaCloud />,
      title: "Cloud Solutions",
      desc: "Scalable cloud infrastructure designed for high-availability and seamless performance."
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      title: "Cyber Security",
      desc: "Advanced threat protection and data encryption to keep your digital assets safe 24/7."
    },
    {
      id: 3,
      icon: <FaCode />,
      title: "Software Dev",
      desc: "Custom-built enterprise software solutions tailored to your specific business logic."
    },
    {
      id: 4,
      icon: <FaRobot />,
      title: "AI & Automation",
      desc: "Leveraging machine learning to automate workflows and drive intelligent decision making."
    },
    {
      id: 5,
      icon: <FaMobileAlt />,
      title: "Mobile Apps",
      desc: "High-performance iOS and Android applications with intuitive user experiences."
    },
    {
      id: 6,
      icon: <FaChartLine />,
      title: "Data Analytics",
      desc: "Transforming raw data into actionable insights through visual business intelligence."
    }
  ];

  return (
    <section id='services' className="services-section">
      <div className="serv-container">
        <div className="serv-section-header">
          <h4 className="serv-subtitle">Our Expertise</h4>
          <h2 className="serv-title">Premium IT Solutions for <span>SmartCore</span></h2>
          <div className="serv-underline"></div>
        </div>

        <div className="services-grid">
          {serviceData.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="serv-icon-wrapper">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="card-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;