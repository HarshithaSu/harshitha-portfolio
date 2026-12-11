
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail,
  Phone, MapPin, Menu, X, Code2, Database, BrainCircuit,
  Cloud, GraduationCap, BriefcaseBusiness, Award, Cpu,
  Terminal, Heart, Music, Trophy, Users, Sparkles
} from "lucide-react";
import "./App.css";

const profile = {
  name: "Harshitha S",
  email: "harshudhruva@gmail.com",
  phone: "+91 8971956779",
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/harshitha-suresh-594b1736a/",
  github: "https://github.com/HarshithaSu",
};

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["C", "Java", "Python", "JavaScript", "HTML", "CSS", "SQL", "Assembly Language"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["TensorFlow", "Scikit-learn", "LangChain", "SpaCy", "Deep Learning", "Machine Learning"],
  },
  {
    title: "Database & Tools",
    icon: Database,
    skills: ["MongoDB", "Jupyter Notebook", "VS Code", "Git", "GitHub", "Power BI", "MATLAB", "MultiSim"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS EC2", "AWS S3", "Docker", "Kubernetes", "Jenkins", "Maven", "Shell Scripting"],
  },
  {
    title: "Core Computer Science",
    icon: Cpu,
    skills: ["Data Structures", "OOP", "Operating Systems", "Computer Networks"],
  },
];

const projects = [
  {
    number: "01",
    title: "DSPristine AI",
    subtitle: "Employee Attrition Prediction & HR Analytics",
    description: "An AI-powered HR analytics platform designed to predict employee attrition and provide insights that support employee retention strategies.",
    technologies: ["Python", "Machine Learning", "Streamlit", "Pandas", "Scikit-learn"],
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "Sign Language to Text Conversion",
    subtitle: "Flex Sensor Based Embedded System",
    description: "A sign language conversion system using flex sensors to recognize hand gestures and convert them into readable text.",
    technologies: ["Arduino UNO", "Flex Sensors", "Embedded C/C++", "HC-05 Bluetooth", "LCD"],
    icon: Cpu,
  },
  {
    number: "03",
    title: "Image Denoising with Deep Neural Networks",
    subtitle: "Deep Learning Project",
    description: "A deep learning-based approach to remove noise from images and improve image quality using convolutional neural networks.",
    technologies: ["Python", "TensorFlow", "OpenCV", "NumPy", "CNN"],
    icon: Database,
  },
  {
    number: "04",
    title: "Multimodal Fusion of Brain Imaging Data",
    subtitle: "Brain Tumour Detection and Classification",
    description: "A machine learning and deep learning-based project focused on brain tumour detection and classification using brain imaging data.",
    technologies: ["Python", "Machine Learning", "Deep Learning", "MRI Processing", "NumPy"],
    icon: BrainCircuit,
  },
];

const education = [
  {
    degree: "Master of Computer Applications",
    institution: "M S Ramaiah College of Arts, Science and Commerce",
    score: "CGPA: 9.45",
    location: "Bengaluru, Karnataka",
  },
  {
    degree: "B.Sc. – Electronics and Computer Science",
    institution: "Government Science College (Autonomous)",
    score: "CGPA: 9.28",
    location: "Hassan, Karnataka",
  },
  {
    degree: "Pre-University Course – Science",
    institution: "BGS PU Science and Commerce College",
    score: "90%",
    location: "Hassan, Karnataka",
  },
];

const certifications = [
  "Power BI",
  "OpenAI GPT-3 Developers",
  "Introduction to OpenAI GPT Models",
  "Programming in Java – NPTEL",
  "Budgeting and Finance Planning",
];

const experience = [
  {
    role: "Data Science Intern",
    company: "Dyashin Technosoft Pvt. Ltd.",
    duration: "25 May 2026 – 01 September 2026",
    location: "Bengaluru | On-site",
    description: "Worked on data science concepts, data preprocessing, exploratory data analysis, data visualization and machine learning model development.",
    project: "DSPristine AI – Employee Attrition Prediction & HR Analytics",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      className="section-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalText, setTerminalText] = useState("");
  const [terminalOutput, setTerminalOutput] = useState(
    "Welcome! Type 'help' to explore."
  );

  const navigation = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

  const scrollToSection = (section) => {
    document.getElementById(section.toLowerCase())?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  const handleTerminal = (event) => {
    event.preventDefault();
    const command = terminalText.trim().toLowerCase();

    const commands = {
      help: "Available commands: about, skills, projects, contact, clear",
      about: "I am Harshitha S, an MCA student interested in software development, AI and technology.",
      skills: "Python, Java, C, JavaScript, SQL, Machine Learning, TensorFlow and more.",
      projects: "My projects include DSPristine AI, Sign Language to Text Conversion, Image Denoising and Brain Tumour Classification.",
      contact: `Email: ${profile.email} | Location: ${profile.location}`,
      clear: "",
    };

    setTerminalOutput(
      command === ""
        ? "Please enter a command."
        : commands[command] ?? `Command not found: ${command}. Type 'help' for available commands.`
    );
    setTerminalText("");
  };

  const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  return (
    <div className="portfolio">
      <header className="navbar section-container">

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navigation.map((item) => (
            <button key={item} onClick={() => scrollToSection(item)}>
              {item}
            </button>
          ))}
          <button className="nav-contact" onClick={() => scrollToSection("Contact")}>
            Let's Connect <ArrowUpRight size={16} />
          </button>
        </nav>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div className="availability" variants={fadeUp}>
              <span className="availability-dot" />
              WELCOME TO MY PORTFOLIO
            </motion.div>

            <motion.h1 className="hero-title" variants={fadeUp}>
              Hi, I'm <span>Harshitha S</span>
            </motion.h1>

            <motion.h2 className="hero-subtitle" variants={fadeUp}>
              MCA Student <span>& Aspiring Developer</span>
            </motion.h2>

            <motion.p className="hero-description" variants={fadeUp}>
              Passionate about building meaningful digital experiences through
              programming, artificial intelligence and innovative technology.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeUp}>
              <button className="button button-primary" onClick={() => scrollToSection("Projects")}>
                Explore My Work <ArrowUpRight size={18} />
              </button>
              <a className="button button-outline" href="/resume.pdf" download="Harshitha_S_Resume.pdf">
                <Download size={18} /> Download Resume
              </a>
            </motion.div>

            <motion.div className="hero-socials" variants={fadeUp}>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github /> GitHub
              </a>
              <a href={emailLink} target="_blank" rel="noopener noreferrer" aria-label="Email">
                <Mail /> Email
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <div className="visual-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />

            <div className="hero-monogram">
              <span>H</span>
              <small>HARSHITHA S</small>
            </div>

            <div className="floating-tag tag-code"><Code2 /> Development</div>
            <div className="floating-tag tag-ai"><BrainCircuit /> Artificial Intelligence</div>
            <div className="floating-tag tag-data"><Database /> Data Science</div>
          </motion.div>

          <button className="scroll-indicator" onClick={() => scrollToSection("About")}>
            <span>SCROLL TO EXPLORE</span><ArrowDown size={18} />
          </button>
        </section>

        {/* ABOUT */}
        <section className="section-container section-space" id="about">
          <SectionHeading
            eyebrow="GET TO KNOW ME"
            title={<>About <span>Me</span></>}
            description="A little introduction about who I am."
          />

          <div className="about-grid">
            <motion.div className="glass-card about-main" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="card-icon"><GraduationCap /></div>
              <h3>My Journey</h3>
              <p>
                I am an MCA student with a strong interest in software development,
                artificial intelligence and emerging technologies. I enjoy learning
                new concepts and applying them through practical projects.
              </p>
              <p>
                My academic journey has helped me develop problem-solving abilities,
                technical knowledge and a passion for continuous learning.
              </p>
            </motion.div>

            <motion.div className="glass-card about-side" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {[
                [<Code2 />, "Development", "Building practical applications"],
                [<BrainCircuit />, "Artificial Intelligence", "Exploring AI and machine learning"],
                [<Database />, "Problem Solving", "Learning through real-world projects"],
                [<Sparkles />, "Creativity", "Combining technology with ideas"],
              ].map(([icon, title, description]) => (
                <motion.div className="highlight-card" variants={fadeUp} key={title}>
                  <div className="card-icon">{icon}</div>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section-container section-space" id="skills">
          <SectionHeading
            eyebrow="WHAT I WORK WITH"
            title={<>Technical <span>Skills</span></>}
            description="Technologies and tools I have explored."
          />
          <motion.div className="skills-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <motion.div className="glass-card skill-card" variants={fadeUp} key={group.title}>
                  <div className="skill-title"><Icon /><h3>{group.title}</h3></div>
                  <div className="tag-list">
                    {group.skills.map((skill) => <span className="tech-tag" key={skill}>{skill}</span>)}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* EXPERIENCE */}
        <section className="section-container section-space" id="experience">
          <SectionHeading
            eyebrow="MY PROFESSIONAL JOURNEY"
            title={<>Experience <span>& Internship</span></>}
            description="My practical learning experience."
          />
          {experience.map((item) => (
            <motion.div className="glass-card experience-card" key={item.company} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="experience-top">
                <div className="experience-icon"><BriefcaseBusiness /></div>
                <span className="experience-date">{item.duration}</span>
              </div>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p className="muted"><MapPin size={15} /> {item.location}</p>
              <p>{item.description}</p>
              <div className="tag-list"><span className="tech-tag">{item.project}</span></div>
            </motion.div>
          ))}
        </section>

        {/* PROJECTS */}
        <section className="section-container section-space" id="projects">
          <SectionHeading
            eyebrow="MY WORK"
            title={<>Featured <span>Projects</span></>}
            description="Ideas transformed into practical solutions."
          />
          <motion.div className="projects-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.article className="glass-card project-card" variants={fadeUp} key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <Icon className="project-icon" size={30} />
                  </div>
                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.technologies.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </section>

        {/* EDUCATION */}
        <section className="section-container section-space" id="education">
          <SectionHeading
            eyebrow="ACADEMIC BACKGROUND"
            title={<>My <span>Education</span></>}
            description="The foundation of my technical journey."
          />
          <div className="education-layout">
            <div className="education-timeline">
              {education.map((item, index) => (
                <motion.div className="education-item" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} key={item.degree}>
                  <div className="timeline-marker"><GraduationCap size={19} /></div>
                  <div className="glass-card education-card">
                    <span className="education-period">0{index + 1}</span>
                    <h3>{item.degree}</h3>
                    <p>{item.institution}</p>
                    <p>{item.location}</p>
                    <strong>{item.score}</strong>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div className="glass-card certifications" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="card-icon"><Award /></div>
              <h3>Certifications & Achievements</h3>
              <p>Knowledge gained through learning and certification.</p>
              <ul>
                {certifications.map((certificate) => (
                  <li key={certificate}><span className="cert-check">✓</span>{certificate}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* BEYOND TECHNOLOGY */}
        <section className="section-container section-space">
          <SectionHeading
            eyebrow="LIFE BEYOND CODE"
            title={<>Beyond <span>Technology</span></>}
            description="Interests and activities that shape my personality."
          />
          <div className="activities-grid">
            {[
              [<Users />, "Leadership", "Cultural Coordinator – BRV Student Council"],
              [<Trophy />, "Sports", "Throwball player"],
              [<Music />, "Music & Dance", "Interested in singing and dancing performances"],
              [<Heart />, "Discipline", "Discipline Head – School Election Committee"],
            ].map(([icon, title, description]) => (
              <motion.div className="glass-card activity-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} key={title}>
                {icon}<h3>{title}</h3><p>{description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TERMINAL */}
        <section className="section-container section-space">
          <SectionHeading
            eyebrow="A LITTLE INTERACTION"
            title={<>Explore My <span>Terminal</span></>}
            description="Try a few commands to know more about me."
          />
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots"><span /><span /><span /></div>
              <span>harshitha@portfolio:~</span>
              <Terminal size={17} />
            </div>
            <div className="terminal-body">
              <p>Welcome to Harshitha's terminal.</p>
              <p className="terminal-output">{terminalOutput}</p>
              <form className="terminal-form" onSubmit={handleTerminal}>
                <label>$</label>
                <input
                  value={terminalText}
                  onChange={(event) => setTerminalText(event.target.value)}
                  placeholder="Type help..."
                  aria-label="Terminal command"
                />
                <button type="submit">Run</button>
              </form>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section-container section-space" id="contact">
          <SectionHeading
            eyebrow="LET'S CONNECT"
            title={<>Get in <span>Touch</span></>}
            description="Have an opportunity, collaboration or just want to say hello? I'd love to hear from you."
          />
          <motion.div className="contact-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="contact-orb" />
            <h2>Let's create something <span>meaningful.</span></h2>
            <p className="contact-description">
              I'm open to connecting with professionals, exploring opportunities
              and collaborating on exciting technology projects.
            </p>

            <div className="contact-actions">
              <a className="button button-primary" href={emailLink} target="_blank" rel="noopener noreferrer">
                <Mail size={18} /> Send an Email <ArrowUpRight size={16} />
              </a>
              <a className="button button-outline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} /> LinkedIn Profile <ArrowUpRight size={16} />
              </a>
              <a className="button button-outline" href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={18} /> GitHub Profile <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="contact-divider" />
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail />{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone />{profile.phone}</a>
              <span><MapPin />{profile.location}</span>
            </div>
            <p className="contact-note">Thank you for visiting my portfolio!</p>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-container">
        <p>Designed and developed with <Heart size={14} /> by Harshitha S</p>
        <div className="footer-socials">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
          <a href={emailLink} target="_blank" rel="noopener noreferrer" aria-label="Email"><Mail /></a>
        </div>
        <p>© {new Date().getFullYear()} Harshitha S. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
