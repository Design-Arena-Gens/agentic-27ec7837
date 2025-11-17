'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Code2, Briefcase, GraduationCap, ExternalLink } from 'lucide-react';

export default function Home() {
  const projects = [
    {
      title: "E-Commerce Dashboard",
      description: "Admin dashboard built with React, Redux Toolkit, and Material-UI. Features real-time analytics and inventory management.",
      tech: ["React", "Redux", "TypeScript", "Material-UI"],
      link: "#"
    },
    {
      title: "Task Management App",
      description: "Angular-based task tracking application with drag-and-drop functionality and team collaboration features.",
      tech: ["Angular", "RxJS", "NgRx", "SCSS"],
      link: "#"
    },
    {
      title: "Social Media Platform",
      description: "React Native mobile app with real-time chat, image sharing, and social networking capabilities.",
      tech: ["React", "Firebase", "Node.js", "Socket.io"],
      link: "#"
    },
    {
      title: "Financial Analytics Tool",
      description: "Angular enterprise application for financial data visualization with interactive charts and reporting.",
      tech: ["Angular", "D3.js", "Chart.js", "REST API"],
      link: "#"
    }
  ];

  const skills = {
    frameworks: ["React", "Angular", "Next.js", "Vue.js"],
    languages: ["JavaScript", "TypeScript", "HTML5", "CSS3", "SCSS"],
    tools: ["Git", "Webpack", "npm", "Redux", "RxJS", "NgRx"],
    other: ["REST APIs", "GraphQL", "Responsive Design", "Agile/Scrum"]
  };

  const experience = [
    {
      title: "Frontend Developer",
      company: "Tech Solutions Inc.",
      period: "2023 - Present",
      description: "Leading frontend development for enterprise applications using React and Angular. Mentoring junior developers and implementing best practices."
    },
    {
      title: "Junior Frontend Developer",
      company: "Digital Agency Co.",
      period: "2022 - 2023",
      description: "Developed responsive web applications using React and Angular. Collaborated with design and backend teams to deliver high-quality products."
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text"
          >
            &lt;Dev/&gt;
          </motion.div>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-6xl font-bold mb-6">
              Frontend Developer
            </h1>
            <p className="text-2xl text-gray-300 mb-4">
              Specializing in <span className="text-blue-400 font-semibold">React</span> & <span className="text-red-500 font-semibold">Angular</span>
            </p>
            <p className="text-xl text-gray-400 mb-8">
              3 Years of Experience Building Modern Web Applications
            </p>
            <div className="flex justify-center gap-4 mb-12">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                Get In Touch
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="border border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-3 rounded-lg font-semibold transition"
              >
                View Projects
              </motion.a>
            </div>
            <div className="flex justify-center gap-6">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
                <Github size={28} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
                <Linkedin size={28} />
              </a>
              <a href="mailto:dev@example.com" className="hover:text-blue-400 transition">
                <Mail size={28} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-900/50 p-8 rounded-xl border border-gray-700">
                <Code2 className="text-blue-400 mb-4" size={40} />
                <h3 className="text-2xl font-semibold mb-4">Technical Expertise</h3>
                <p className="text-gray-300 leading-relaxed">
                  Passionate frontend developer with 3 years of hands-on experience building scalable,
                  responsive web applications. Proficient in modern JavaScript frameworks including React
                  and Angular, with a strong focus on clean code, performance optimization, and user experience.
                </p>
              </div>
              <div className="bg-gray-900/50 p-8 rounded-xl border border-gray-700">
                <Briefcase className="text-purple-400 mb-4" size={40} />
                <h3 className="text-2xl font-semibold mb-4">Professional Journey</h3>
                <p className="text-gray-300 leading-relaxed">
                  Started as a junior developer and quickly progressed to handling complex enterprise
                  applications. Experienced in working with cross-functional teams, implementing best
                  practices, and delivering high-quality solutions that meet business objectives.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
            <div className="space-y-6">
              {experience.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-blue-500/50 transition"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-blue-400">{job.title}</h3>
                      <p className="text-xl text-gray-300">{job.company}</p>
                    </div>
                    <span className="text-gray-400 bg-gray-700 px-4 py-2 rounded-lg">{job.period}</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{job.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-gray-900/50 p-8 rounded-xl border border-gray-700 hover:border-blue-500/50 transition"
                >
                  <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition"
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-12 text-center">Skills & Technologies</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(skills).map(([category, items], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800/50 p-6 rounded-xl border border-gray-700"
                >
                  <h3 className="text-xl font-semibold mb-4 capitalize text-blue-400">
                    {category}
                  </h3>
                  <ul className="space-y-2">
                    {items.map((skill, i) => (
                      <li key={i} className="text-gray-300 flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
            <p className="text-xl text-gray-300 mb-8">
              I'm currently available for freelance work and full-time opportunities.
            </p>
            <div className="flex justify-center gap-6">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:dev@example.com"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition inline-flex items-center gap-2"
              >
                <Mail size={20} />
                Send Email
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-4 rounded-lg font-semibold transition inline-flex items-center gap-2"
              >
                <Linkedin size={20} />
                Connect on LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-700">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Frontend Developer Portfolio. Built with React & Next.js</p>
        </div>
      </footer>
    </main>
  );
}
