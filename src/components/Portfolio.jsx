import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Database,
  Server,
} from "lucide-react";
import oge from "../assets/oge.jpeg";

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = ["home", "about", "skills", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      name: "JobMe",
      subtitle: "Job Marketplace",
      link: "https://jobme-client.vercel.app",
      description:
        "A comprehensive job marketplace platform connecting employers with talented professionals",
      tech: ["React", "Node.js", "MongoDB"],
      gradient: "from-violet-600 to-fuchsia-600",
    },
    {
      name: "MB Events",
      subtitle: "Event Platform",
      link: "https://mbevents.vercel.app/",
      description:
        "Modern event management system for seamless event planning and ticketing",
      tech: ["TypeScript", "Express", "React"],
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      name: "Torii Gate",
      subtitle: "Real Estate",
      link: "https://torii-gate-zeta.vercel.app",
      description:
        "Elegant real estate platform with advanced property search and listings",
      tech: ["React", "MongoDB", "Node.js"],
      gradient: "from-orange-500 to-red-600",
    },
    {
      name: "Inklune",
      subtitle: "Blog Website",
      link: "https://inklune.vercel.app/",
      description:
        "Content-rich blogging platform with modern publishing tools",
      tech: ["JavaScript", "Express", "MongoDB"],
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      name: "CoBuilders",
      subtitle: "Cleaning Services",
      link: "https://cobuilders-fe.vercel.app/",
      description:
        "Professional cleaning service platform with booking and management features",
      tech: ["React", "TypeScript", "Node.js"],
      gradient: "from-indigo-600 to-purple-600",
    },
  ];

  const skills = {
    frontend: [
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 95 },
      { name: "Tailwind CSS", level: 90 },
    ],
    backend: [
      { name: "Node.js", level: 92 },
      { name: "Express", level: 90 },
      { name: "MongoDB", level: 88 },
      { name: "REST APIs", level: 93 },
    ],
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Custom Cursor Effect */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Work+Sans:wght@300;400;500;600&display=swap');
        
        * {
          font-family: 'Work Sans', sans-serif;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Playfair Display', serif;
        }

        .gradient-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .animated-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #667eea 75%, #764ba2 100%);
          background-size: 300% 300%;
          animation: gradientShift 8s ease infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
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

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }

        .stagger-1 { animation-delay: 0.1s; }
        .stagger-2 { animation-delay: 0.2s; }
        .stagger-3 { animation-delay: 0.3s; }
        .stagger-4 { animation-delay: 0.4s; }
        .stagger-5 { animation-delay: 0.5s; }

        .project-card {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .project-card:hover {
          transform: translateY(-12px);
        }

        .noise-bg {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
      `}</style>

      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "glass-effect py-4" : "bg-transparent py-6"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="text-2xl md:text-3xl font-bold">
              <span className="gradient-text">EBO</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {["home", "about", "skills", "projects", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize text-sm tracking-wider transition-all duration-300 hover:text-purple-400 ${
                      activeSection === item
                        ? "text-purple-400 font-semibold"
                        : "text-gray-300"
                    }`}
                  >
                    {item}
                  </button>
                ),
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full glass-effect">
            <div className="px-4 py-6 space-y-4">
              {["home", "about", "skills", "projects", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left capitalize py-2 text-lg hover:text-purple-400 transition-colors"
                  >
                    {item}
                  </button>
                ),
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen relative flex items-center justify-center overflow-hidden noise-bg"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div
            className="absolute top-40 right-10 w-72 h-72 bg-fuchsia-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute -bottom-20 left-1/2 w-72 h-72 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-25">
          <div className="opacity-0 animate-fade-in-up">
            <p className="text-purple-400 text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-light">
              Full Stack Web Developer
            </p>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight opacity-0 animate-fade-in-up stagger-1">
            Eze Bibian
            <br />
            <span className="gradient-text">Ogechukwu</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 opacity-0 animate-fade-in-up stagger-2 font-light leading-relaxed">
            Crafting elegant digital experiences with modern web technologies.
            Specializing in React, TypeScript, and full-stack development.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-fade-in-up stagger-3">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full text-white font-medium hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 border border-purple-400 rounded-full text-purple-400 font-medium hover:bg-purple-400 hover:text-black transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>

          <div className="flex gap-6 justify-center mt-16 opacity-0 animate-fade-in-up stagger-4">
            <a
              href="https://github.com/bibianeze"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors transform hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/bibian-eze-aa175a324?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors transform hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:ezebibian4@gmail.com"
              className="text-gray-400 hover:text-purple-400 transition-colors transform hover:scale-110"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 relative noise-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                About <span className="gradient-text">Me</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p className="text-lg">
                  I'm a passionate full-stack developer with a keen eye for
                  creating seamless, user-centric web applications. My expertise
                  spans across modern JavaScript frameworks and backend
                  technologies.
                </p>
                <p className="text-lg">
                  With a strong foundation in both frontend and backend
                  development, I bring ideas to life through clean code,
                  thoughtful architecture, and pixel-perfect design
                  implementation.
                </p>
                <p className="text-lg">
                  When I'm not coding, I'm exploring new technologies,
                  contributing to open-source projects, and constantly learning
                  to stay at the forefront of web development.
                </p>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-purple-400 hover:text-white transition-all duration-300 transform hover:scale-105"
                >
                  Let's Collaborate
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden glass-effect p-1">
                <div className="w-full h-full bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-xl flex items-center justify-center">
                  {/* Image placeholder - user will add their image */}
                  <div className="text-center py-5 p-8 flex flex-col items-center">
                   

                    <img
                      src={oge}
                      alt=""
                      className="h-[550px]  object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-600 rounded-full filter blur-2xl opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-fuchsia-600 rounded-full filter blur-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-24 md:py-32 bg-gradient-to-b from-black to-purple-950/20 relative overflow-hidden"
      >
        {/* Background decorative elements */}
        <div className="absolute top-20 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-fuchsia-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6">
            Technology <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            Leveraging modern tools and frameworks to build exceptional digital
            experiences
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Frontend */}
            <div className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Code2 size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Frontend</h3>
                  <p className="text-gray-400 text-sm">User Interface</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "React",
                  "TypeScript",
                  "JavaScript",
                  "Tailwind CSS",
                  "HTML5",
                  "CSS3",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-3 p-3 bg-black/30 rounded-lg hover:bg-black/50 transition-all duration-300 group/item"
                  >
                    <div className="w-2 h-2 rounded-full bg-purple-500 group-hover/item:scale-150 transition-transform duration-300"></div>
                    <span className="text-gray-300 font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Server size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Backend</h3>
                  <p className="text-gray-400 text-sm">Server Side</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "Node.js",
                  "Express",
                  "REST APIs",
                  "MongoDB",
                  "Authentication",
                  "API Design",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-3 p-3 bg-black/30 rounded-lg hover:bg-black/50 transition-all duration-300 group/item"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-500 group-hover/item:scale-150 transition-transform duration-300"></div>
                    <span className="text-gray-300 font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Others */}
            <div className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Database size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Tools & More</h3>
                  <p className="text-gray-400 text-sm">Development</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "Git & GitHub",
                  "Responsive Design",
                  "Web Performance",
                  "UI/UX Design",
                  "Agile/Scrum",
                  "Testing",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-3 p-3 bg-black/30 rounded-lg hover:bg-black/50 transition-all duration-300 group/item"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 group-hover/item:scale-150 transition-transform duration-300"></div>
                    <span className="text-gray-300 font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Tech Highlight */}
          <div className="glass-effect rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Full Stack Development
              </h3>
              <p className="text-gray-400">
                Building end-to-end solutions with modern web technologies
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-6 bg-black/30 rounded-xl hover:bg-gradient-to-br hover:from-purple-600/20 hover:to-fuchsia-600/20 transition-all duration-300 border border-purple-500/0 hover:border-purple-500/50">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  20+
                </div>
                <div className="text-sm text-gray-400">Projects Completed</div>
              </div>

              <div className="text-center p-6 bg-black/30 rounded-xl hover:bg-gradient-to-br hover:from-cyan-600/20 hover:to-blue-600/20 transition-all duration-300 border border-cyan-500/0 hover:border-cyan-500/50">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  10+
                </div>
                <div className="text-sm text-gray-400">Technologies</div>
              </div>

              <div className="text-center p-6 bg-black/30 rounded-xl hover:bg-gradient-to-br hover:from-emerald-600/20 hover:to-teal-600/20 transition-all duration-300 border border-emerald-500/0 hover:border-emerald-500/50">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  100%
                </div>
                <div className="text-sm text-gray-400">Responsive</div>
              </div>

              <div className="text-center p-6 bg-black/30 rounded-xl hover:bg-gradient-to-br hover:from-orange-600/20 hover:to-red-600/20 transition-all duration-300 border border-orange-500/0 hover:border-orange-500/50">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  ∞
                </div>
                <div className="text-sm text-gray-400">Possibilities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 relative noise-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={project.name} className="project-card group">
                <div className="glass-effect rounded-2xl overflow-hidden h-full">
                  {/* Project Header with Gradient */}
                  <div
                    className={`h-48 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold mb-1">
                        {project.name}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="relative z-10 flex gap-2">
                      {project.tech.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-6 space-y-4">
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors group-hover:gap-3 duration-300 font-medium"
                    >
                      View Project <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 md:py-32 bg-gradient-to-b from-purple-950/20 to-black"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Let's Create Something{" "}
            <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's work
            together to bring your ideas to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <a
              href="mailto:ezebibian4@gmail.com"
              className="px-10 py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full text-white font-medium hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Mail size={20} /> Send an Email
            </a>
            <a
              href="https://www.linkedin.com/in/bibian-eze-aa175a324?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border border-purple-400 rounded-full text-purple-400 font-medium hover:bg-purple-400 hover:text-black transition-all duration-300 flex items-center gap-2"
            >
              <Linkedin size={20} /> Connect on LinkedIn
            </a>
          </div>

          <div className="pt-12 border-t border-gray-800">
            <div className="flex gap-8 justify-center mb-8">
              <a
                href="https://github.com/bibianeze"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-colors transform hover:scale-110"
              >
                <Github size={28} />
              </a>
              <a
                href="https://www.linkedin.com/in/bibian-eze-aa175a324?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-colors transform hover:scale-110"
              >
                <Linkedin size={28} />
              </a>
              <a
                href="mailto:ezebibian4@gmail.com"
                className="text-gray-400 hover:text-purple-400 transition-colors transform hover:scale-110"
              >
                <Mail size={28} />
              </a>
            </div>
            <p className="text-gray-500 text-sm">
              © 2024 Eze Bibian Ogechukwu. Crafted with passion and precision.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
