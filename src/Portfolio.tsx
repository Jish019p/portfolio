import React, { useState, useEffect, useRef } from 'react';
import './Portfolio.css';

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('skills');
  const [isSideMenuOpen, setIsSideMenuOpen] = useState<boolean>(false);
  const [displayText, setDisplayText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(true);
  
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorTrail, setCursorTrail] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [scrollY, setScrollY] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse move effect for cursor glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Add trail particle
      const newParticle = { x: e.clientX, y: e.clientY, id: Date.now() };
      setCursorTrail(prev => [...prev.slice(-5), newParticle]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typing animation effect
  useEffect(() => {
    const text = "JISHAN";
    let index = 0;
    
    const typingInterval = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 200);

    return () => clearInterval(typingInterval);
  }, []);

  // Scroll animation observer
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-on-scroll');
        }
      });
    }, observerOptions);

    const refs = [aboutRef, servicesRef, portfolioRef, contactRef];
    refs.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      refs.forEach(ref => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  const openTab = (tabName: string) => {
    setActiveTab(tabName);
  };

  const openMenu = () => {
    setIsSideMenuOpen(true);
  };

  const closeMenu = () => {
    setIsSideMenuOpen(false);
  };

  const handleWhatsAppMessage = () => {
    const phoneNumber = '916264697646'; // Your phone number without + or spaces
    const message = 'Hello! I would like to get in touch with you.';
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <div>
      {/* Loading Screen */}
      {isLoading && (
        <div className="loading-screen">
          <div className="loader">
            <span>J</span>
            <span>I</span>
            <span>S</span>
            <span>H</span>
            <span>A</span>
            <span>N</span>
          </div>
        </div>
      )}
      
      {/* Custom Cursor Effect */}
      <div 
        className="cursor-glow" 
        style={{ 
          left: `${mousePosition.x}px`, 
          top: `${mousePosition.y}px` 
        }}
      />
      {cursorTrail.map((particle, index) => (
        <div
          key={particle.id}
          className="cursor-trail"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            opacity: (index + 1) / cursorTrail.length,
            transform: `scale(${(index + 1) / cursorTrail.length})`
          }}
        />
      ))}
      
      {/* Header Section */}
      <div id="header">
        <div className="container">
          <nav>
            <img src="/portfolio/images/logos.png" className="logo" alt="Logo" />
            <ul id="sidemenu" style={{ left: isSideMenuOpen ? '0' : '-200px' }}>
              <li><a href="#header">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
              <i className="fa-solid fa-circle-xmark" style={{ marginLeft:"30px", left: isSideMenuOpen ? '0' : '-25px' }} onClick={closeMenu}></i>
            </ul>
            <i className="fa-duotone fa-solid fa-bars" id='ham' style={{ display: isSideMenuOpen ? 'none' : 'block' }} onClick={openMenu}></i>
          </nav>
          <div className="header-text">
            <p>Mern Stack Developer</p>
            <h1>I'm <span style={{ 
              borderRight: isTyping ? '3px solid #ff004f' : 'none',
              paddingRight: '5px',
              animation: isTyping ? 'blink 0.7s step-end infinite' : 'none'
            }}>{displayText}</span> ANSARI<br /> from INDIA</h1>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div id="about" ref={aboutRef}>
        <div className="container">
          <div className="row">
            <div className="about-col-1" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
              <img src="/portfolio/images/Background.jpeg" alt="Profile" />
            </div>
            <div className="about-col-2">
              <h1 className="sub-title">About me</h1>
              <br />
              <p>
                I'm an engineering student at Chamelidevi group of institution Indore, INDIA. As an engineering student, I am deeply committed to mastering the art and science of problem-solving.
                My academic journey has equipped me with a solid foundation in mathematics, physics, and core engineering principles, which I actively apply to real-world challenges through hands-on projects and internships.
                I thrive in collaborative environments, where my teamwork and communication skills come to the forefront. I'm also passionate about staying updated with the latest technological advancements and continuously seek opportunities to expand my knowledge. My ultimate goal is to leverage my engineering expertise to innovate and contribute meaningfully to the field.
              </p>
              <div className="tab-titles">
                <p 
                  className={`tab-link ${activeTab === 'skills' ? 'active-link' : ''}`} 
                  onClick={() => openTab('skills')}
                >
                  Skills
                </p>
                <p 
                  className={`tab-link ${activeTab === 'experience' ? 'active-link' : ''}`} 
                  onClick={() => openTab('experience')}
                >
                  Experience
                </p>
                <p 
                  className={`tab-link ${activeTab === 'education' ? 'active-link' : ''}`} 
                  onClick={() => openTab('education')}
                >
                  Education
                </p>
              </div>
              <div className={`tab-contents ${activeTab === 'skills' ? 'active-tab' : ''}`} id="skills">
                <ul>
                  <li>
                    <span>Full Stack</span><br />
                    I'm a python web developer builds and maintains web applications using frameworks like Django and Flask, focusing on backend development, database management, and API integration
                  </li>
                  <li>
                    <span>Mern Stack </span><br />
                    I design user-friendly interfaces, ensuring a smooth and engaging user experience in digital products using techs like HTML, CSS, Javascript and react.js
                  </li>
                </ul>
              </div>
              <div className={`tab-contents ${activeTab === 'experience' ? 'active-tab' : ''}`} id="experience">
                <ul>
                  <li>
                    <span>HACKATHONS & Clubs (2022-now)</span><br />
                    <li>
                        <span>Kriyeta 2.0</span>
                        <br />
                        Participated in Kriyeta 2.0 Hackathon and developed a project on smart attendance system using facial recognition technology.
                    </li>
                    <li>
                        <span>Hackwave 1.0 & 2.0</span>
                        <br />
                        Participated in Hackwave 1.0 & 2.0 Hackathon and developed projects on web applications focusing on social good and community engagement.
                    </li>
                    <li>
                        <span>EDS CDGI Chapter</span> <br />
                        Active member of EDS CDGI Chapter, participating in coding challenges and contributing to the coding community within the institution.
                    </li>
                  </li>
                  <li>
                    <span>Internships (2022-now)</span><br />
                    <li>
                        <span>Next Web Works</span> <br />
                        I have worked as Frontend Intern Learnig React.js and Express.js for 3 months.
                    </li>
                    <li>
                        <span>Smartnex.in</span> <br />
                        I have worked as a Mern Stack Developer Intern Building web applications using node.js and React.js for 3 months.
                    </li>
                  </li>
                </ul>
              </div>
              <div className={`tab-contents ${activeTab === 'education' ? 'active-tab' : ''}`} id="education">
                <ul>
                  <li>
                    <span>SCHOOL</span><br />
                    <li>
                        <span>High School</span><br />
                        I completed my high school from Master Mind Academy Sr. Sec. School, Madhya Pradesh, INDIA with <span>93%</span> in 2020.
                    </li>
                    <li>
                        <span>Higher Secondary School</span><br />
                        I completed my higher secondary school from Master Mind Academy Sr. Sec. School, Madhya Pradesh, INDIA with <span>91%</span> in 2022.
                    </li>
                  </li>
                  <li>
                    <span>Under Graduation</span><br />
                    <li>
                        <span>Bachelor of Technology</span><br />
                        Currently pursuing B.Tech in Computer Science Engineering from Chamelidevi Group of Institutions, Indore, Madhya Pradesh, INDIA with a current CGPA of <span>7.87</span>.
                    </li>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" ref={servicesRef}>
        <div className="container">
          <h1 className="sub-title">My services</h1>
          <div className="service-list">
            <div>
              <i className="fa-solid fa-web-awesome"></i>
              <h2>Mern Stack Development</h2>
              <p>
                I design user-friendly interfaces, ensuring a smooth and engaging user experience in digital products using techs like HTML, CSS, Javascript and react.js + typescript, node.js, express.js, mongodb.
              </p>
              <a href="https://github.com/Jish019p">Check Projects</a>
            </div>
            <div>
              <i className="fa-brands fa-app-store"></i>
              <h2>Full Stack Development</h2>
              <p>
                builds and maintains web applications using frameworks like Django and Flask, focusing on backend development, database management, and API integration
              </p>
              <a href="https://github.com/Jish019p">check Projects</a>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <div id="portfolio" ref={portfolioRef}>
        <div className="container">
          <h1 className="sub-title">My Work</h1>
          <div className="work-list">
            <div className="work">
              <img src="/portfolio/images/work-1.png" alt="Work 1" />
              <div className="layer">
                <h3>Aaradhya Dharma</h3>
                <p>My Initial Project of E-commerce website with Python Full Stacj Development</p>
                <a href="https://github.com/Jish019p/aaradhyadharma"><i className="fa-solid fa-up-right-from-square"></i></a>
              </div>
            </div>
            <div className="work">
              <img src="/portfolio/images/work-2.png" alt="Work 2" />
              <div className="layer">
                <h3>HealthFrigma</h3>
                <p>A platform of Gym , HealthCares , And Nutrients For maintaining their clients and User Friendly outcomes.</p>
                <a href="https://github.com/Jish019p/minor-fitness"><i className="fa-solid fa-up-right-from-square"></i></a>
              </div>
            </div>
            <div className="work">
              <img src="/portfolio/images/work-3.png" alt="Work 3" />
              <div className="layer">
                <h3>Ec-producerent</h3>
                <p>An e-commerce platform designed to connect producers and consumers efficiently. With multiple management works as their Business Requires with React+typescript and Node.js Techs.</p>
                <a href="#"><i className="fa-solid fa-up-right-from-square"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" ref={contactRef}>
        <div className="row">
          <div className="contact-left">
            <h1 className="sub-title">Contact me</h1>
            <p>
              <i className="fa-solid fa-message"></i>
              jishanbusiness099@gmail.com
            </p>
            <p>
              <i className="fa-solid fa-phone"></i>
              +916264697646
            </p>
            <div className="social">
             
              <a href=" https://x.com/ANSARIXjishan?t=WkxnCvWCr_i5wC4q5URU7A&s=08"><i className="fa-brands fa-twitter"></i></a>
              <a href="https://www.instagram.com/jish.01?igsh=MnoxbG1lMmdpYTR3"><i className="fa-brands fa-instagram"></i></a>
              <a href="https://www.linkedin.com/in/jishan-ansari-74363a280"><i className="fa-brands fa-linkedin"></i></a>
              
            </div>
            <a href="images/jishan's resume.pdf" download className="btn btn2">
              Download CV
            </a>
          </div>
          <div className="contact-right">
            <button onClick={handleWhatsAppMessage} className="btn btn2 whatsapp-btn">
              <i className="fa-brands fa-whatsapp"></i> Message on WhatsApp
            </button>
            <p style={{ marginTop: '20px', color: '#ababab' }}>
              Click the button above to send me a message directly on WhatsApp!
            </p>
          </div>
        </div>
        <div className="copyright">
          2023 @ jishan <i className="fa-solid fa-heart"></i> copyright
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
