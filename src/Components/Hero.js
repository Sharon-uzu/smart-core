import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Zap, Shield, Cpu } from 'lucide-react';
import logo from '../Assets/logo.png'

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },
    backgroundOrbs: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    },
    orb1: {
      position: 'absolute',
      width: '600px',
      height: '600px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
      top: '-200px',
      right: '-100px',
      animation: 'float 20s ease-in-out infinite',
      transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
    },
    orb2: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
      bottom: '-150px',
      left: '-100px',
      animation: 'float 25s ease-in-out infinite reverse',
      transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`
    },
    orb3: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 70%)',
      top: '50%',
      left: '50%',
      animation: 'pulse 15s ease-in-out infinite',
      transform: 'translate(-50%, -50%)'
    },
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease',
      backgroundColor: scrolled ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
    },
    nav: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '1.25rem 1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      
    },
    navLinks: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center'
    },
    navLink: {
      color: '#e2e8f0',
      textDecoration: 'none',
      fontSize: '0.95rem',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      position: 'relative',
      padding: '0.5rem 0'
    },
    ctaButton: {
      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      color: 'white',
      padding: '0.75rem 1.5rem',
      borderRadius: '9999px',
      border: 'none',
      fontSize: '0.95rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    mobileMenuButton: {
      display: 'none',
      background: 'none',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      padding: '0.5rem'
    },
    mobileMenu: {
      position: 'fixed',
      top: 0,
      right: isMenuOpen ? 0 : '-100%',
      width: '80%',
      maxWidth: '400px',
      height: '100vh',
      backgroundColor: 'rgba(15, 23, 42, 0.98)',
      backdropFilter: 'blur(10px)',
      transition: 'right 0.3s ease',
      zIndex: 1001,
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem'
    },
    mobileMenuClose: {
      alignSelf: 'flex-end',
      background: 'none',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      padding: '0.5rem'
    },
    heroSection: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '8rem 1.5rem 4rem',
      position: 'relative',
      zIndex: 1
    },
    heroContent: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '3rem',
      alignItems: 'center',
      minHeight: 'calc(100vh - 8rem)'
    },
    heroText: {
      animation: 'slideInLeft 1s ease-out'
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: 'rgba(59, 130, 246, 0.1)',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      padding: '0.5rem 1rem',
      borderRadius: '9999px',
      color: '#60a5fa',
      fontSize: '0.875rem',
      fontWeight: '500',
      marginBottom: '1.5rem',
      animation: 'fadeInDown 1s ease-out'
    },
    mainHeading: {
      fontSize: '2.8rem',
      fontWeight: 'bold',
      lineHeight: '1.1',
      color: 'white',
      marginBottom: '1.5rem',
      animation: 'fadeInUp 1s ease-out 0.2s backwards'
    },
    gradient: {
      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    subheading: {
      fontSize: '1.05rem',
      color: '#cbd5e1',
      lineHeight: '1.8',
      marginBottom: '2rem',
      animation: 'fadeInUp 1s ease-out 0.4s backwards'
    },
    buttonGroup: {
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap',
      animation: 'fadeInUp 1s ease-out 0.6s backwards'
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      color: 'white',
      padding: '1rem 2rem',
      borderRadius: '9999px',
      border: 'none',
      fontSize: '0.8rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    secondaryButton: {
      background: 'transparent',
      color: 'white',
      padding: '1rem 2rem',
      borderRadius: '9999px',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      fontSize: '0.8rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '2rem',
      marginTop: '4rem',
      animation: 'fadeInUp 1s ease-out 0.8s backwards'
    },
    statItem: {
      textAlign: 'center'
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '0.5rem'
    },
    statLabel: {
      color: '#94a3b8',
      fontSize: '0.95rem'
    },
    heroVisual: {
      position: 'relative',
      animation: 'slideInRight 1s ease-out'
    },
    heroImageContainer: {
      position: 'relative',
      marginBottom: '3rem',
      borderRadius: '1.5rem',
      overflow: 'hidden',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
      animation: 'fadeInUp 1s ease-out 0.4s backwards'
    },
    heroImage: {
      width: '100%',
      height: 'auto',
      display: 'block',
      borderRadius: '1.5rem'
    },
    cardsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '1.5rem',
      animation: 'fadeInUp 1s ease-out 0.6s backwards'
    },
    floatingCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '1rem',
      padding: '1.5rem',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    cardIcon: {
      width: '2.5rem',
      height: '2.5rem',
      borderRadius: '0.75rem',
      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '1rem'
    },
    cardTitle: {
      color: 'white',
      fontSize: '1rem',
      fontWeight: '600',
      marginBottom: '0.5rem'
    },
    cardDescription: {
      color: '#94a3b8',
      fontSize: '0.875rem',
      lineHeight: '1.6'
    }
  };

  const keyframes = `
    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(30px, -30px); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
      50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.1); }
    }
    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-50px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(50px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes floatCard {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }
    @media (max-width: 768px) {
      .nav-links { display: none !important; }
      .mobile-menu-button { display: block !important; }
      .hero-content { grid-template-columns: 1fr !important; }
      .main-heading { font-size: 2rem !important; }
      .stats-container { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
      .cards-grid { grid-template-columns: 1fr !important; }
    }
    @media (min-width: 769px) and (max-width: 1024px) {
      .main-heading { font-size: 2.5rem !important; }
    }
    @media (min-width: 1025px) {
      .hero-content { grid-template-columns: 1fr 1fr !important; }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <div id='home' style={styles.container}>
        <div style={styles.backgroundOrbs}>
          <div style={styles.orb1}></div>
          <div style={styles.orb2}></div>
          <div style={styles.orb3}></div>
        </div>

        <header style={styles.header}>
          <nav style={styles.nav}>
            <div style={styles.logo}>
              {/* <img src={logo} width={32} /> */}
              SmartCore
            </div>
            
            <div style={styles.navLinks} className="nav-links">
              <a href="#home" style={styles.navLink}>Home</a>
              <a href="#about" style={styles.navLink}>About</a>
              <a href="#services" style={styles.navLink}>Services</a>
              <a href="#contact" style={styles.navLink}>Contact</a>
              <button 
                style={styles.ctaButton}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                Get Started
                <ChevronRight size={18} />
              </button>
            </div>

            <button 
              style={styles.mobileMenuButton} 
              className="mobile-menu-button"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu size={28} />
            </button>
          </nav>
        </header>

        <div style={styles.mobileMenu}>
          <button style={styles.mobileMenuClose} onClick={() => setIsMenuOpen(false)}>
            <X size={28} />
          </button>
          <a href="#services" style={{...styles.navLink, fontSize: '1.25rem'}} onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#solutions" style={{...styles.navLink, fontSize: '1.25rem'}} onClick={() => setIsMenuOpen(false)}>Solutions</a>
          <a href="#about" style={{...styles.navLink, fontSize: '1.25rem'}} onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#contact" style={{...styles.navLink, fontSize: '1.25rem'}} onClick={() => setIsMenuOpen(false)}>Contact</a>
          <button style={{...styles.ctaButton, marginTop: '1rem'}}>
            Get Started
            <ChevronRight size={18} />
          </button>
        </div>

        <section style={styles.heroSection}>
          <div style={styles.heroContent} className="hero-content">
            <div style={styles.heroText}>
              <div style={styles.badge}>
                <Zap size={16} />
                Next-Generation IT Solutions
              </div>
              
              <h1 style={styles.mainHeading} className="main-heading">
                Transform Your Business with{' '}
                <span style={styles.gradient}>Intelligent Technology</span>
              </h1>
              
              <p style={styles.subheading}>
                Empowering enterprises with cutting-edge cloud solutions, AI-driven automation, 
                and cybersecurity excellence. Your digital transformation partner.
              </p>
              
              <div style={styles.buttonGroup}>
                <a href='#contact' style={{textDecoration:'none'}}>
                  <button 
                    style={styles.primaryButton}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    Contact Us
                    <ChevronRight size={20} />
                  </button>
                </a>
                {/* <button 
                  style={styles.secondaryButton}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  Watch Demo
                </button> */}
              </div>

              {/* <div style={styles.statsContainer} className="stats-container">
                <div style={styles.statItem}>
                  <div style={styles.statNumber}>500+</div>
                  <div style={styles.statLabel}>Projects Delivered</div>
                </div>
                <div style={styles.statItem}>
                  <div style={styles.statNumber}>98%</div>
                  <div style={styles.statLabel}>Client Satisfaction</div>
                </div>
                <div style={styles.statItem}>
                  <div style={styles.statNumber}>24/7</div>
                  <div style={styles.statLabel}>Support Available</div>
                </div>
              </div> */}
            </div>

            <div style={styles.heroVisual}>
              <div style={styles.heroImageContainer}>
                <svg style={styles.heroImage} viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
                  {/* Modern tech illustration */}
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#8b5cf6', stopOpacity: 1}} />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#8b5cf6', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity: 1}} />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Background */}
                  <rect width="800" height="600" fill="url(#grad1)" opacity="0.1"/>
                  
                  {/* Circuit board pattern */}
                  <g opacity="0.3">
                    <line x1="100" y1="150" x2="250" y2="150" stroke="#3b82f6" strokeWidth="2"/>
                    <line x1="250" y1="150" x2="250" y2="250" stroke="#3b82f6" strokeWidth="2"/>
                    <circle cx="250" cy="250" r="8" fill="#3b82f6" filter="url(#glow)"/>
                    <line x1="550" y1="200" x2="700" y2="200" stroke="#8b5cf6" strokeWidth="2"/>
                    <line x1="550" y1="200" x2="550" y2="350" stroke="#8b5cf6" strokeWidth="2"/>
                    <circle cx="550" cy="350" r="8" fill="#8b5cf6" filter="url(#glow)"/>
                  </g>
                  
                  {/* Central monitor/dashboard */}
                  <rect x="250" y="150" width="300" height="200" rx="15" fill="rgba(15, 23, 42, 0.8)" stroke="url(#grad1)" strokeWidth="3"/>
                  
                  {/* Dashboard elements */}
                  <rect x="270" y="170" width="100" height="60" rx="8" fill="url(#grad1)" opacity="0.6">
                    <animate attributeName="opacity" values="0.6;0.9;0.6" dur="2s" repeatCount="indefinite"/>
                  </rect>
                  <rect x="390" y="170" width="140" height="30" rx="6" fill="#334155"/>
                  <rect x="390" y="210" width="140" height="30" rx="6" fill="#334155"/>
                  <rect x="270" y="250" width="260" height="80" rx="8" fill="#1e293b"/>
                  
                  {/* Data visualization lines */}
                  <polyline points="290,280 310,270 330,275 350,260 370,265 390,255 410,260 430,250 450,255 470,245 490,250 510,240" 
                    fill="none" stroke="url(#grad2)" strokeWidth="3" opacity="0.8">
                    <animate attributeName="stroke-dasharray" values="0,500;500,0" dur="3s" repeatCount="indefinite"/>
                  </polyline>
                  
                  {/* Floating data nodes */}
                  <g>
                    <circle cx="150" cy="300" r="30" fill="url(#grad1)" opacity="0.3">
                      <animate attributeName="cy" values="300;280;300" dur="3s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="150" cy="300" r="15" fill="url(#grad1)" filter="url(#glow)">
                      <animate attributeName="cy" values="300;280;300" dur="3s" repeatCount="indefinite"/>
                    </circle>
                    <text x="150" y="305" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">AI</text>
                  </g>
                  
                  <g>
                    <circle cx="650" cy="380" r="30" fill="url(#grad2)" opacity="0.3">
                      <animate attributeName="cy" values="380;360;380" dur="2.5s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="650" cy="380" r="15" fill="url(#grad2)" filter="url(#glow)">
                      <animate attributeName="cy" values="380;360;380" dur="2.5s" repeatCount="indefinite"/>
                    </circle>
                    <text x="650" y="385" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">CLOUD</text>
                  </g>
                  
                  <g>
                    <circle cx="400" cy="450" r="25" fill="#3b82f6" opacity="0.3">
                      <animate attributeName="r" values="25;30;25" dur="2s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="400" cy="450" r="12" fill="#3b82f6" filter="url(#glow)">
                      <animate attributeName="r" values="12;15;12" dur="2s" repeatCount="indefinite"/>
                    </circle>
                  </g>
                  
                  {/* Connecting lines with animation */}
                  <line x1="180" y1="300" x2="250" y2="250" stroke="url(#grad1)" strokeWidth="2" opacity="0.5" strokeDasharray="5,5">
                    <animate attributeName="stroke-dashoffset" values="0;-10" dur="1s" repeatCount="indefinite"/>
                  </line>
                  <line x1="550" y1="250" x2="635" y2="370" stroke="url(#grad2)" strokeWidth="2" opacity="0.5" strokeDasharray="5,5">
                    <animate attributeName="stroke-dashoffset" values="0;-10" dur="1s" repeatCount="indefinite"/>
                  </line>
                  
                  {/* Security shield icon */}
                  <g transform="translate(100, 100)">
                    <path d="M20,0 L40,10 L40,30 Q40,45 20,50 Q0,45 0,30 L0,10 Z" fill="url(#grad1)" opacity="0.8" filter="url(#glow)"/>
                    <path d="M15,20 L18,23 L25,16" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </g>
                </svg>
              </div>

              {/* <div style={styles.cardsGrid} className="cards-grid">
                <div 
                  style={styles.floatingCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={styles.cardIcon}>
                    <Shield size={20} color="white" />
                  </div>
                  <div style={styles.cardTitle}>Security</div>
                  <div style={styles.cardDescription}>
                    Enterprise-grade protection powered by AI
                  </div>
                </div>

                <div 
                  style={styles.floatingCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.5)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(139, 92, 246, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={styles.cardIcon}>
                    <Zap size={20} color="white" />
                  </div>
                  <div style={styles.cardTitle}>Performance</div>
                  <div style={styles.cardDescription}>
                    Lightning-fast infrastructure and delivery
                  </div>
                </div>

                <div 
                  style={styles.floatingCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.borderColor = 'rgba(236, 72, 153, 0.5)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(236, 72, 153, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={styles.cardIcon}>
                    <Cpu size={20} color="white" />
                  </div>
                  <div style={styles.cardTitle}>Automation</div>
                  <div style={styles.cardDescription}>
                    Smart workflows that boost productivity
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}