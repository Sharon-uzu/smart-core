import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaGithub, FaInstagram } from 'react-icons/fa';

const ContactSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email Us',
      detail: 'hello@smartcore.tech',
      link: 'mailto:hello@smartcore.tech',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: <FaPhone />,
      title: 'Call Us',
      detail: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Visit Us',
      detail: '123 Tech Street, Silicon Valley, CA 94025',
      link: 'https://maps.google.com',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    }
  ];

  const socialLinks = [
    { icon: <FaLinkedin />, url: '#', label: 'LinkedIn' },
    { icon: <FaTwitter />, url: '#', label: 'Twitter' },
    { icon: <FaGithub />, url: '#', label: 'GitHub' },
    { icon: <FaInstagram />, url: '#', label: 'Instagram' }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      position: 'relative',
      overflowX: 'hidden', // PREVENTS SIDE SCROLL
      padding: '40px 20px',
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    },
    backgroundOrbs: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      overflow: 'hidden',
      pointerEvents: 'none'
    },
    orb: {
      position: 'absolute',
      borderRadius: '50%',
      filter: 'blur(80px)',
      opacity: 0.3,
      animation: 'float 20s infinite ease-in-out'
    },
    orb1: { width: '400px', height: '400px', background: 'linear-gradient(135deg, #667eea, #764ba2)', top: '-200px', left: '-200px' },
    orb2: { width: '350px', height: '350px', background: 'linear-gradient(135deg, #f093fb, #f5576c)', bottom: '-150px', right: '-150px', animationDelay: '7s' },
    orb3: { width: '300px', height: '300px', background: 'linear-gradient(135deg, #4facfe, #00f2fe)', top: '50%', right: '10%', animationDelay: '14s' },
    content: { maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 },
    header: { textAlign: 'center', marginBottom: '80px' },
    subtitle: { color: '#a0aec0', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '10px', fontWeight: '600' },
    title: { fontSize: '48px', fontWeight: '700', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '20px', lineHeight: '1.2' },
    description: { color: '#cbd5e0', fontSize: '18px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' },
    cardsContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '60px' },
    card: {textDecoration:'none', background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', borderRadius: '24px', padding: '20px 17px', border: '1px solid rgba(255, 255, 255, 0.1)', transition: 'all 0.4s ease', cursor: 'pointer', position: 'relative' },
    cardGlow: { position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '150%', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', opacity: 0, transition: 'opacity 0.4s ease' },
    iconWrapper: { width: '50px', height: '50px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', color: 'white', marginBottom: '25px' },
    cardTitle: { fontSize: '22px', fontWeight: '700', color: 'white', marginBottom: '12px' },
    cardDetail: { fontSize: '16px', color: '#a0aec0', lineHeight: '1.6' },
    footerDivider: { height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)', marginTop: '60px', marginBottom: '60px' },
    footerContent: { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '60px', marginBottom: '50px' },
    footerBrand: { maxWidth: '300px' },
    footerLogo: { fontSize: '32px', fontWeight: '800', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' },
    footerTagline: { color: '#a0aec0', fontSize: '14px', lineHeight: '1.6' },
    footerLinks: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' },
    footerColumn: { display: 'flex', flexDirection: 'column', gap: '12px' },
    footerColumnTitle: { fontSize: '16px', fontWeight: '700', color: 'white', marginBottom: '8px' },
    footerLink: { color: '#a0aec0', fontSize: '14px', textDecoration: 'none', transition: 'color 0.3s ease' },
    footerBottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '30px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' },
    copyright: { color: '#718096', fontSize: '14px' },
    footerSocial: { display: 'flex', gap: '15px' },
    footerSocialLink: { width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', color: '#a0aec0', textDecoration: 'none' },
  };

  const mediaQueries = `
    @media (max-width: 768px) {
      .title { font-size: 32px !important; }
      .brand-c{
        margin:auto
      }
      .footerContent { 
        grid-template-columns: 1fr !important; 
        text-align: center !important;
        gap: 40px !important;
      }
      .footerBrand { margin: 0 auto !important; }
      .footerLinks { 
        grid-template-columns: 1fr 1fr !important; 
        gap: 30px !important; 
      }
      .footerColumn { align-items: center !important; }
      .footerBottom { 
        flex-direction: column !important; 
        gap: 20px !important; 
      }
    }


     @media (max-width: 400px) {
     
      .footerLinks { 
        grid-template-columns: 1fr!important; 
      }
      
    }
  `;

  return (
    <>
      <style>{mediaQueries}</style>
      <div id='contact' style={styles.container}>
        <div style={styles.backgroundOrbs}>
          <div style={{...styles.orb, ...styles.orb1}}></div>
          <div style={{...styles.orb, ...styles.orb2}}></div>
          <div style={{...styles.orb, ...styles.orb3}}></div>
        </div>

        <div style={styles.content}>
          <div style={styles.header}>
            <div style={styles.subtitle} className="subtitle">GET IN TOUCH</div>
            <h1 style={styles.title} className="title">Let's Build Something Amazing Together</h1>
            <p style={styles.description} className="description">
              We're here to transform your ideas into innovative digital solutions.
            </p>
          </div>

          <div style={styles.cardsContainer} className="cardsContainer">
            {contactInfo.map((item, index) => (
              <a key={index} href={item.link} className="card" style={styles.card}
                onMouseEnter={() => setHoveredCard(index)} onMouseLeave={() => setHoveredCard(null)}>
                <div style={{...styles.cardGlow, opacity: hoveredCard === index ? 1 : 0}}></div>
                <div style={{...styles.iconWrapper, background: item.gradient}}>{item.icon}</div>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={{...styles.cardDetail, color: hoveredCard === index ? 'white' : '#a0aec0'}}>{item.detail}</p>
              </a>
            ))}
          </div>

          <div style={styles.footerDivider}></div>

          <div className="footer">
            <div className="footerContent" style={styles.footerContent}>
              <div className='brand-c' style={styles.footerBrand}>
                <h2 style={styles.footerLogo}>SmartCore</h2>
                <p style={styles.footerTagline}>Innovating the future of technology</p>
              </div>
              
              <div className="footerLinks" style={styles.footerLinks}>
                <div className="footerColumn" style={styles.footerColumn}>
                  <h4 style={styles.footerColumnTitle}>Company</h4>
                  <a href="#" style={styles.footerLink}>About Us</a>
                  <a href="#" style={styles.footerLink}>Careers</a>
                </div>
                <div className="footerColumn" style={styles.footerColumn}>
                  <h4 style={styles.footerColumnTitle}>Services</h4>
                  <a href="#" style={styles.footerLink}>Web Dev</a>
                  <a href="#" style={styles.footerLink}>Mobile Apps</a>
                </div>
                <div className="footerColumn" style={styles.footerColumn}>
                  <h4 style={styles.footerColumnTitle}>Support</h4>
                  <a href="#" style={styles.footerLink}>Help Center</a>
                  <a href="#" style={styles.footerLink}>Privacy</a>
                </div>
              </div>
            </div>
            
            <div className="footerBottom" style={styles.footerBottom}>
              <p style={styles.copyright}>© 2024 SmartCore. All rights reserved.</p>
              <div style={styles.footerSocial}>
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.url} style={styles.footerSocialLink}>{social.icon}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactSection;