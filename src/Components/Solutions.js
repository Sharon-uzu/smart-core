import React, { useState, useEffect } from 'react';
import { FaCloud, FaShieldAlt, FaMobileAlt, FaChartLine, FaRobot, FaDatabase } from 'react-icons/fa';

export default function Solutions() {
  const [activeCard, setActiveCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: (e.clientY / window.innerHeight) * 20 - 10
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const solutions = [
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure that grows with your business needs",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      icon: <FaShieldAlt />,
      title: "Cybersecurity",
      description: "Enterprise-grade security solutions to protect your digital assets",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Development",
      description: "Native and cross-platform apps that deliver exceptional user experiences",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      icon: <FaChartLine />,
      title: "Data Analytics",
      description: "Transform raw data into actionable insights for informed decisions",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    {
      icon: <FaRobot />,
      title: "AI Integration",
      description: "Leverage artificial intelligence to automate and optimize operations",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
    {
      icon: <FaDatabase />,
      title: "Database Management",
      description: "Robust database solutions for efficient data storage and retrieval",
      gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)"
    }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      padding: '80px 20px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    backgroundOrb1: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      background: 'radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0) 70%)',
      borderRadius: '50%',
      top: '-100px',
      right: '-100px',
      animation: 'float 20s ease-in-out infinite',
      transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
    },
    backgroundOrb2: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      background: 'radial-gradient(circle, rgba(250, 112, 154, 0.15) 0%, rgba(254, 225, 64, 0) 70%)',
      borderRadius: '50%',
      bottom: '-100px',
      left: '-100px',
      animation: 'float 15s ease-in-out infinite reverse',
      transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px',
      position: 'relative',
      zIndex: 1
    },
    subtitle: {
      color: '#a78bfa',
      fontSize: '14px',
      fontWeight: '600',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      marginBottom: '15px',
      animation: 'fadeInDown 1s ease-out'
    },
    title: {
      fontSize: 'clamp(32px, 5vw, 56px)',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #667eea 0%, #f5576c 50%, #4facfe 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '20px',
      animation: 'fadeInUp 1s ease-out',
      lineHeight: '1.2'
    },
    description: {
      color: '#cbd5e1',
      fontSize: 'clamp(16px, 2vw, 20px)',
      maxWidth: '700px',
      margin: '0 auto',
      lineHeight: '1.8',
      animation: 'fadeInUp 1s ease-out 0.2s backwards'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      maxWidth: '1400px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 1,
      padding: '0 10px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '24px',
      padding: '40px 30px',
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      animation: 'fadeInUp 0.8s ease-out backwards'
    },
    cardHover: {
      transform: 'translateY(-10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)'
    },
    cardGlow: {
      position: 'absolute',
      top: '-50%',
      left: '-50%',
      width: '200%',
      height: '200%',
      opacity: 0,
      transition: 'opacity 0.4s ease',
      pointerEvents: 'none'
    },
    cardGlowActive: {
      opacity: 0.15
    },
    iconWrapper: {
      width: '70px',
      height: '70px',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '25px',
      position: 'relative',
      transition: 'transform 0.4s ease',
      animation: 'scaleIn 0.6s ease-out backwards'
    },
    iconWrapperHover: {
      transform: 'scale(1.1) rotate(5deg)'
    },
    icon: {
      fontSize: '32px',
      color: 'white',
      filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))'
    },
    cardTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: '15px',
      transition: 'color 0.3s ease'
    },
    cardDescription: {
      fontSize: '16px',
      color: '#94a3b8',
      lineHeight: '1.7',
      transition: 'color 0.3s ease'
    },
    cardDescriptionHover: {
      color: '#cbd5e1'
    },
    decorativeLine: {
      position: 'absolute',
      bottom: '0',
      left: '0',
      width: '0',
      height: '3px',
      transition: 'width 0.4s ease'
    },
    decorativeLineActive: {
      width: '100%'
    },
    '@keyframes fadeInUp': {
      from: {
        opacity: 0,
        transform: 'translateY(30px)'
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)'
      }
    },
    '@keyframes fadeInDown': {
      from: {
        opacity: 0,
        transform: 'translateY(-30px)'
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)'
      }
    },
    '@keyframes float': {
      '0%, 100%': {
        transform: 'translate(0, 0)'
      },
      '50%': {
        transform: 'translate(30px, 30px)'
      }
    },
    '@keyframes scaleIn': {
      from: {
        transform: 'scale(0)',
        opacity: 0
      },
      to: {
        transform: 'scale(1)',
        opacity: 1
      }
    }
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fadeInDown {
            from {
              opacity: 0;
              transform: translateY(-30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translate(0, 0);
            }
            50% {
              transform: translate(30px, 30px);
            }
          }
          
          @keyframes scaleIn {
            from {
              transform: scale(0);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }

          @media (max-width: 768px) {
            .solutions-grid {
              grid-template-columns: 1fr !important;
              gap: 20px !important;
            }
          }
          
          @media (max-width: 480px) {
            .card-padding {
              padding: 30px 20px !important;
            }
          }
        `}
      </style>
      
      <div style={styles.backgroundOrb1}></div>
      <div style={styles.backgroundOrb2}></div>

      <div style={styles.header}>
        <div style={styles.subtitle}>OUR SOLUTIONS</div>
        <h2 style={styles.title}>Empowering Your Digital Future</h2>
        <p style={styles.description}>
          Cutting-edge technology solutions designed to transform your business and drive innovation
        </p>
      </div>

      <div style={styles.grid} className="solutions-grid">
        {solutions.map((solution, index) => (
          <div
            key={index}
            style={{
              ...styles.card,
              ...(activeCard === index ? styles.cardHover : {}),
              animationDelay: `${index * 0.1}s`
            }}
            className="card-padding"
            onMouseEnter={() => setActiveCard(index)}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div
              style={{
                ...styles.cardGlow,
                background: solution.gradient,
                ...(activeCard === index ? styles.cardGlowActive : {})
              }}
            ></div>
            
            <div
              style={{
                ...styles.iconWrapper,
                background: solution.gradient,
                ...(activeCard === index ? styles.iconWrapperHover : {}),
                animationDelay: `${index * 0.1 + 0.2}s`
              }}
            >
              <div style={styles.icon}>{solution.icon}</div>
            </div>

            <h3 style={styles.cardTitle}>{solution.title}</h3>
            <p style={{
              ...styles.cardDescription,
              ...(activeCard === index ? styles.cardDescriptionHover : {})
            }}>
              {solution.description}
            </p>

            <div
              style={{
                ...styles.decorativeLine,
                background: solution.gradient,
                ...(activeCard === index ? styles.decorativeLineActive : {})
              }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
}