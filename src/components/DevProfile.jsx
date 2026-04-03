import React, { useState, useEffect } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiMapPin,
  FiCalendar,
  FiAward,
  FiUsers,
  FiCode,
  FiDatabase,
  FiTool,
  FiTrendingUp,
  FiStar,
  FiHeart,
  FiBriefcase,
  FiExternalLink,
  FiGithub as FiGitHubAlt,
} from "react-icons/fi";
import "../styles/devprofile.css";

const DevProfile = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Data developer (pamer dikit gapapa 😎)
  const developer = {
    name: "Muzashi Yukihime",
    role: "Fullstack React Developer",
    avatar: "https://avatars.githubusercontent.com/u/181690591?v=4",
    bio: "Senior Frontend Engineer dengan 3+ tahun pengalaman membangun aplikasi web skalabel. Passionate tentang React ecosystem, performance optimization, dan developer experience. Saat ini fokus membangun komunitas developer Indonesia.",
    location: "Banyumas, Indonesia",
    email: "muzashiyukihime@outlook.com",
    github: "https://github.com/muzashiyukihimecoding",
    // linkedin: "https://linkedin.com/in/alexwijaya",
    // twitter: "https://twitter.com/alexwijaya",
    joinDate: "2024",

    skills: {
      frontend: [
        "React",
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "Redux",
        "Vue.js",
      ],
      backend: ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB"],
      tools: ["Git", "Docker", "AWS", "Vite", "Figma", "Jest"],
      soft: [
        "Team Leadership",
        "Technical Writing",
        "Mentoring",
        "Public Speaking",
      ],
    },

    experiences: [
      {
        title: "Lead Frontend Engineer",
        company: "TechCorp Indonesia",
        period: "2022 - Sekarang",
        desc: "Memimpin tim 5 frontend developer, mengembangkan design system, dan meningkatkan performance website hingga 40%.",
        tech: ["React", "TypeScript", "Tailwind", "Storybook"],
      },
      {
        title: "React Developer",
        company: "StartupIn Digital",
        period: "2020 - 2022",
        desc: "Membangun 10+ fitur interaktif, integrasi REST API, dan mengimplementasikan unit testing dengan Jest.",
        tech: ["React", "Redux", "Node.js", "MongoDB"],
      },
    ],

    projects: [
      {
        name: "ReactLearn Platform",
        desc: "Platform pembelajaran React interaktif dengan kuis dan code editor real-time.",
        tech: ["React", "Vite", "CSS Modules", "LocalStorage"],
        link: "#",
        github: "#",
        image: "📚",
      },
      {
        name: "Portfolio Generator",
        desc: "Web app untuk membuat portfolio developer secara otomatis dari GitHub API.",
        tech: ["Next.js", "Tailwind", "Framer Motion", "GitHub API"],
        link: "#",
        github: "#",
        image: "🎨",
      },
      {
        name: "TaskFlow",
        desc: "Aplikasi manajemen tugas real-time dengan drag & drop dan notifikasi.",
        tech: ["React", "Socket.io", "Express", "MongoDB"],
        link: "#",
        github: "#",
        image: "✅",
      },
    ],

    achievements: [
      {
        icon: <FiAward />,
        title: "Top Speaker",
        desc: "React Conference 2024",
      },
      {
        icon: <FiUsers />,
        title: "500+ Mentee",
        desc: "Program React Mastery",
      },
      {
        icon: <FiTrendingUp />,
        title: "10K+ GitHub Stars",
        desc: "Open source contributions",
      },
      {
        icon: <FiHeart />,
        title: "Community Hero",
        desc: "Dicoding Award 2023",
      },
    ],

    stats: {
      projects: 45,
      yearsExp: 5,
      clients: 28,
      commits: "2.5k+",
    },
  };

  const skillCategories = [
    { name: "Frontend", items: developer.skills.frontend, icon: <FiCode /> },
    { name: "Backend", items: developer.skills.backend, icon: <FiDatabase /> },
    { name: "Tools", items: developer.skills.tools, icon: <FiTool /> },
  ];

  return (
    <section id="devprofile" className="devprofile">
      <div className="container">
        {/* Header */}
        <div className="profile-header">
          <div className="profile-badge">
            <span>👨‍💻 Developer Portfolio</span>
          </div>
          <h2 className="section-title">
            Meet the <span className="gradient-text">Developer</span>
          </h2>
          <p className="section-subtitle">
            Fullstack developer dengan pengalaman industri & passion membagikan
            ilmu
          </p>
        </div>

        <div className={`profile-content ${isVisible ? "fade-in" : ""}`}>
          {/* Hero Card */}
          <div className="profile-hero">
            <div className="hero-left">
              <div className="avatar-wrapper">
                <img src={developer.avatar} alt={developer.name} />
                <div className="online-badge"></div>
              </div>
              <h1>{developer.name}</h1>
              <p className="role">{developer.role}</p>
              <div className="quick-info">
                <span>
                  <FiMapPin /> {developer.location}
                </span>
                <span>
                  <FiCalendar /> Joined {developer.joinDate}
                </span>
              </div>
              <div className="social-links">
                <a
                  href={developer.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub />
                </a>
                <a
                  href={developer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiLinkedin />
                </a>
                <a
                  href={developer.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiTwitter />
                </a>
                <a href={`mailto:${developer.email}`}>
                  <FiMail />
                </a>
              </div>
            </div>
            <div className="hero-right">
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>{developer.stats.projects}+</h3>
                  <p>Projects</p>
                </div>
                <div className="stat-card">
                  <h3>{developer.stats.yearsExp}+</h3>
                  <p>Years Exp</p>
                </div>
                <div className="stat-card">
                  <h3>{developer.stats.clients}+</h3>
                  <p>Clients</p>
                </div>
                <div className="stat-card">
                  <h3>{developer.stats.commits}</h3>
                  <p>Commits</p>
                </div>
              </div>
              <div className="bio-card">
                <p>{developer.bio}</p>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="profile-tabs">
            <button
              className={activeTab === "about" ? "active" : ""}
              onClick={() => setActiveTab("about")}
            >
              <FiCode /> Skills & Tools
            </button>
            <button
              className={activeTab === "exp" ? "active" : ""}
              onClick={() => setActiveTab("exp")}
            >
              <FiBriefcase /> Experience
            </button>
            <button
              className={activeTab === "projects" ? "active" : ""}
              onClick={() => setActiveTab("projects")}
            >
              <FiStar /> Featured Projects
            </button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {/* Skills Tab */}
            {activeTab === "about" && (
              <div className="skills-container">
                {skillCategories.map((cat, idx) => (
                  <div key={idx} className="skill-category">
                    <div className="category-header">
                      {cat.icon}
                      <h3>{cat.name}</h3>
                    </div>
                    <div className="skills-list">
                      {cat.items.map((skill, i) => (
                        <span key={i} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                {/* Soft Skills */}
                <div className="skill-category">
                  <div className="category-header">
                    <FiUsers />
                    <h3>Soft Skills</h3>
                  </div>
                  <div className="skills-list">
                    {developer.skills.soft.map((skill, i) => (
                      <span key={i} className="skill-tag soft">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === "exp" && (
              <div className="experience-container">
                <div className="timeline">
                  {developer.experiences.map((exp, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-dot"></div>
                      <div className="timeline-content">
                        <div className="timeline-header">
                          <h3>{exp.title}</h3>
                          <span className="company">{exp.company}</span>
                          <span className="period">{exp.period}</span>
                        </div>
                        <p>{exp.desc}</p>
                        <div className="tech-stack">
                          {exp.tech.map((t, i) => (
                            <span key={i}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Achievements */}
                <div className="achievements">
                  <h3>Achievements 🏆</h3>
                  <div className="achievements-grid">
                    {developer.achievements.map((ach, idx) => (
                      <div key={idx} className="achievement-card">
                        <div className="ach-icon">{ach.icon}</div>
                        <h4>{ach.title}</h4>
                        <p>{ach.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === "projects" && (
              <div className="projects-container">
                <div className="projects-grid">
                  {developer.projects.map((project, idx) => (
                    <div key={idx} className="project-card">
                      <div className="project-icon">{project.image}</div>
                      <h3>{project.name}</h3>
                      <p>{project.desc}</p>
                      <div className="project-tech">
                        {project.tech.map((t, i) => (
                          <span key={i}>{t}</span>
                        ))}
                      </div>
                      <div className="project-links">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FiGitHubAlt /> Code
                        </a>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FiExternalLink /> Demo
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="github-stats">
                  <div className="github-card">
                    <FiGithub />
                    <h4>GitHub Insights</h4>
                    <p>
                      10+ public repositories | 500+ stars | Active contributor
                    </p>
                    <a
                      href={developer.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Profile →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevProfile;
