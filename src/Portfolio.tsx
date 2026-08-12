import React, { useState, useEffect, useRef } from 'react';
import {
  FaReact,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaAws,
  FaCloud,
  FaNpm,
  FaJsSquare,
  FaPython,
  FaCode,
  FaLock,
  FaRobot,
  FaGoogle,
  FaHtml5,
  FaCss3Alt,
  FaTerminal,
  FaTools,
  FaBrain,
  FaShieldAlt,
  FaLaptopCode
} from 'react-icons/fa';
import {
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiLangchain,
  SiNodedotjs,
  SiCplusplus
} from 'react-icons/si';
import './Portfolio.css';

const techStack = [
  { name: 'React.js', icon: FaReact, color: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'TailwindCSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Vite', icon: SiVite, color: '#A855F7' },
  { name: 'JavaScript', icon: FaJsSquare, color: '#F7DF1E' },
  { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#68A063' },
  { name: 'Express.js', icon: SiExpress, color: '#FFFFFF' },
  { name: 'REST API', icon: FaCode, color: '#8B5CF6' },
  { name: 'JWT', icon: FaShieldAlt, color: '#F05A28' },
  { name: 'RBAC', icon: FaLock, color: '#38BDF8' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'MySQL', icon: SiMysql, color: '#00758F' },
  { name: 'Python', icon: FaPython, color: '#3776AB' },
  { name: 'C++', icon: SiCplusplus, color: '#00599C' },
  { name: 'LangChain', icon: SiLangchain, color: '#6EE7B7' },
  { name: 'LangGraph', icon: FaRobot, color: '#F59E0B' },
  { name: 'CrewAI', icon: FaRobot, color: '#10B981' },
  { name: 'MCP', icon: FaTools, color: '#22C55E' },
  { name: 'RAG', icon: FaDatabase, color: '#3B82F6' },
  { name: 'Prompt Engineering', icon: FaTerminal, color: '#F97316' },
  { name: 'Autonomous AI Agents', icon: FaRobot, color: '#8B5CF6' },
  { name: 'Google Gemini API', icon: FaGoogle, color: '#4285F4' },
  { name: 'OpenAI API', icon: FaBrain, color: '#10A37F' },
  { name: 'Git', icon: FaGitAlt, color: '#F05032' },
  { name: 'GitHub', icon: FaGithub, color: '#F5F5F5' },
  { name: 'npm', icon: FaNpm, color: '#CB3837' },
  { name: 'VS Code', icon: FaLaptopCode, color: '#007ACC' },
  { name: 'GitHub Copilot', icon: FaGithub, color: '#A78BFA' },
  { name: 'Vercel', icon: FaCloud, color: '#FFFFFF' },
  { name: 'AWS', icon: FaAws, color: '#FF9900' }
];

const projectCards = [
  {
    title: 'Aaradhya Dharma',
    type: 'E-Commerce',
    description: 'My Initial Project of E-commerce website with Python Full Stack Development',
    accent: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    icon: '🛒',
    link: 'https://github.com/Jish019p/aaradhyadharma'
  },
  {
    title: 'HealthFrigma',
    type: 'Health Tech',
    description: 'A platform of Gym, HealthCares, and Nutrients for maintaining clients with user-friendly outcomes.',
    accent: 'linear-gradient(135deg, #34d399 0%, #14b8a6 100%)',
    icon: '💪',
    link: 'https://github.com/Jish019p/minor-fitness'
  },
  {
    title: 'Ec-producerent',
    type: 'Marketplace',
    description: 'An e-commerce platform designed to connect producers and consumers efficiently using React + TypeScript + Node.js.',
    accent: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    icon: '📦',
    link: '#'
  }
];

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('skills');
  const [isSideMenuOpen, setIsSideMenuOpen] = useState<boolean>(false);
  const [displayText, setDisplayText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(true);
  
  const aboutRef = useRef<HTMLDivElement>(null);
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

    const refs = [aboutRef, portfolioRef, contactRef];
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

      {/* Tech Stack Section */}
      <div id="tech-stack" className="tech-stack-section">
        <div className="container">
          <h1 className="sub-title">Tech Stack</h1>
          <div className="tech-stack-all">
            {techStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <button
                  key={tech.name}
                  type="button"
                  className="tech-item"
                  aria-label={tech.name}
                  style={{
                    ['--tech-color' as any]: tech.color,
                    borderColor: `${tech.color}66`,
                    boxShadow: `0 0 0 1px ${tech.color}22`
                  }}
                >
                  <div className="tech-icon-wrap">
                    <Icon className="tech-icon" />
                  </div>
                  <span>{tech.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <div id="portfolio" ref={portfolioRef}>
        <div className="container">
          <h1 className="sub-title">My Work</h1>
          <div className="work-list">
            {projectCards.map((project) => (
              <div key={project.title} className="work">
                <div className="project-visual" style={{ background: project.accent }}>
                  <div className="project-tag">{project.type}</div>
                  <div className="project-icon">{project.icon}</div>
                  <div className="project-shapes">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="layer">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href={project.link} target={project.link.startsWith('http') ? '_blank' : undefined} rel={project.link.startsWith('http') ? 'noreferrer' : undefined}><i className="fa-solid fa-up-right-from-square"></i></a>
                </div>
              </div>
            ))}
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
