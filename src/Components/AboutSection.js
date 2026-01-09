import React, { useState, useEffect } from 'react';
import { FaRocket, FaBullseye, FaBolt, FaShieldAlt } from 'react-icons/fa';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: '500+', label: 'Projects Delivered', delay: 0 },
    { number: '50+', label: 'Expert Team Members', delay: 0.2 },
    { number: '98%', label: 'Client Satisfaction', delay: 0.4 },
    { number: '15+', label: 'Years Experience', delay: 0.6 }
  ];

  const values = [
    {
      icon: FaRocket,
      title: 'Innovation First',
      description: 'Pushing boundaries with cutting-edge technology solutions that drive business transformation.'
    },
    {
      icon: FaBullseye,
      title: 'Client-Centric',
      description: 'Your success is our mission. We build lasting partnerships through exceptional service.'
    },
    {
      icon: FaBolt,
      title: 'Agile Excellence',
      description: 'Rapid development cycles with unwavering commitment to quality and precision.'
    },
    {
      icon: FaShieldAlt,
      title: 'Security Focused',
      description: 'Enterprise-grade security measures integrated into every solution we deliver.'
    }
  ];

  const styles = {
    section: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      padding: '80px 20px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    backgroundOrbs: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      zIndex: 0,
      overflow: 'hidden'
    },
    orb1: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)',
      top: '-150px',
      right: '-150px',
      animation: 'float 20s ease-in-out infinite',
      filter: 'blur(60px)'
    },
    orb2: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)',
      bottom: '-100px',
      left: '-100px',
      animation: 'float 15s ease-in-out infinite reverse',
      filter: 'blur(60px)'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 1
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s ease-out'
    },
    badge: {
      display: 'inline-block',
      padding: '8px 24px',
      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2))',
      border: '1px solid rgba(99, 102, 241, 0.3)',
      borderRadius: '50px',
      color: '#a5b4fc',
      fontSize: '14px',
      fontWeight: '600',
      letterSpacing: '1px',
      textTransform: 'uppercase',
      marginBottom: '20px',
      backdropFilter: 'blur(10px)'
    },
    title: {
      fontSize: 'clamp(2.1rem, 5vw, 3rem)',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #ffffff 0%, #a5b4fc 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '20px',
      lineHeight: '1.2'
    },
    subtitle: {
      fontSize: 'clamp(1rem, 2vw, 1.25rem)',
      color: '#cbd5e1',
      maxWidth: '700px',
      margin: '0 auto',
      lineHeight: '1.6'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '30px',
      marginBottom: '80px'
    },
    statCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '20px',
      padding: '30px',
      textAlign: 'center',
      transition: 'all 0.4s ease',
      cursor: 'pointer'
    },
    statCardHover: {
      background: 'rgba(255, 255, 255, 0.08)',
      transform: 'translateY(-10px)',
      boxShadow: '0 20px 40px rgba(99, 102, 241, 0.2)'
    },
    statNumber: {
      fontSize: 'clamp(2.1rem, 4vw, 3rem)',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #6366f1, #a855f7)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '10px'
    },
    statLabel: {
      fontSize: '1rem',
      color: '#94a3b8',
      fontWeight: '500'
    },
    content: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '40px',
      marginBottom: '60px'
    },
    mainContent: {
      gridColumn: window.innerWidth > 768 ? 'span 2' : 'span 1'
    },
    contentBox: {
      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '24px',
      padding: '40px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
      transition: 'all 0.8s ease-out 0.3s'
    },
    contentTitle: {
      fontSize: 'clamp(1.5rem, 3vw, 2rem)',
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: '20px'
    },
    contentText: {
      fontSize: '1.1rem',
      color: '#cbd5e1',
      lineHeight: '1.8',
      marginBottom: '20px'
    },
    valuesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '30px'
    },
    valueCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '20px',
      padding: '30px',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    },
    valueCardActive: {
      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2))',
      transform: 'translateY(-5px)',
      boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)',
      borderColor: 'rgba(99, 102, 241, 0.5)'
    },
    valueIcon: {
      fontSize: '3rem',
      marginBottom: '20px',
      display: 'block',
      transition: 'transform 0.4s ease',
      color: '#6366f1'
    },
    valueIconActive: {
      transform: 'scale(1.2) rotate(10deg)'
    },
    valueTitle: {
      fontSize: '1.25rem',
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: '12px'
    },
    valueDescription: {
      fontSize: '0.95rem',
      color: '#94a3b8',
      lineHeight: '1.6'
    },
    keyframes: `
      @keyframes float {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        33% { transform: translate(30px, -30px) rotate(120deg); }
        66% { transform: translate(-20px, 20px) rotate(240deg); }
      }
      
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
    `
  };

  return (
    <>
      <style>{styles.keyframes}</style>
      <section id='about' style={styles.section}>
        <div style={styles.backgroundOrbs}>
          <div style={styles.orb1}></div>
          <div style={styles.orb2}></div>
        </div>

        <div style={styles.container}>
          <div style={styles.header}>
            <div style={styles.badge}>About SmartCore</div>
            <h1 style={styles.title}>Transforming Ideas Into Digital Reality</h1>
            <p style={styles.subtitle}>
              Leading the future of technology with innovative solutions that empower businesses to thrive in the digital age
            </p>
          </div>

          <div style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div
                key={index}
                style={{
                  ...styles.statCard,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.6s ease-out ${stat.delay}s`,
                  ...(activeCard === `stat-${index}` ? styles.statCardHover : {})
                }}
                onMouseEnter={() => setActiveCard(`stat-${index}`)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div style={styles.statNumber}>{stat.number}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>

          <div style={styles.content}>
            <div style={{ ...styles.contentBox, ...styles.mainContent }}>
              <h2 style={styles.contentTitle}>Who We Are</h2>
              <p style={styles.contentText}>
                SmartCore is a cutting-edge IT solutions provider dedicated to helping businesses navigate the complexities of digital transformation. With over 15 years of industry experience, we've established ourselves as trusted partners for organizations seeking innovative technology solutions.
              </p>
              <p style={styles.contentText}>
                Our team of expert developers, designers, and strategists work collaboratively to deliver custom software, cloud solutions, and digital platforms that drive measurable business results. We don't just build technology—we craft experiences that elevate your brand and engage your audience.
              </p>
            </div>
          </div>

          <div>
            <h2 style={{ ...styles.contentTitle, textAlign: 'center', marginBottom: '50px', color: '#ffffff' }}>
              Our Core Values
            </h2>
            <div style={styles.valuesGrid}>
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div
                    key={index}
                    style={{
                      ...styles.valueCard,
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                      transition: `all 0.6s ease-out ${0.2 * index}s`,
                      ...(activeCard === `value-${index}` ? styles.valueCardActive : {})
                    }}
                    onMouseEnter={() => setActiveCard(`value-${index}`)}
                    onMouseLeave={() => setActiveCard(null)}
                  >
                    <IconComponent style={{
                      ...styles.valueIcon,
                      ...(activeCard === `value-${index}` ? styles.valueIconActive : {})
                    }} />
                    <h3 style={styles.valueTitle}>{value.title}</h3>
                    <p style={styles.valueDescription}>{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}