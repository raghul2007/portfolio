import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import Navbar from "./Navbar";
import ProjectCard from "./ProjectCard";
import Footer from "./Footer";
import projects from "../data/projects";
import achievements from "../data/achievements";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  // persist theme
  useEffect(() => {
    const stored = localStorage.getItem("r_theme");
    if (stored === "dark") {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("r_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* HERO */}
        <section
          id="home"
          className="flex flex-col items-center justify-center text-center h-[70vh] md:h-screen gradient-bg"
        >
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold"
          >
            Hi, I'm Raghul R. Subramanian
          </motion.h1>
          <p className="mt-4 text-lg md:text-xl">Frontend Developer • UI Designer</p>

          <div className="mt-6 flex items-center gap-4">
            <a
              href="/Raghul_Resume.pdf"
              download
              className="px-6 py-2 rounded-md bg-green-500 text-white hover:bg-green-600"
            >
              Download Resume
            </a>
            <a
              href="#projects"
              className="px-6 py-2 rounded-md border hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              View Projects
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="p-12 max-w-5xl mx-auto">
          <div className="md:flex md:items-center md:gap-8">
            <img
              src="/images/profile.jpg"
              alt="Raghul profile"
              className="w-40 h-40 object-cover rounded-full mx-auto md:mx-0"
            />
            <div className="mt-6 md:mt-0">
              <h2 className="text-3xl font-bold">About Me</h2>
              <p className="mt-3 text-sm">
                I'm a passionate frontend developer focused on building fast, accessible and beautiful
                user interfaces. I enjoy turning ideas into production-ready projects. Education:
                [Your degree / college]. Interests: UI/UX, performance, and open-source.
              </p>

              <h3 className="mt-4 font-semibold">What I do</h3>
              <p className="text-sm">
                Frontend development, UI design, responsive interfaces, and interactive animations.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full">React</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">Tailwind</span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full">JavaScript</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full">Git</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="p-12 bg-gray-200 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Projects</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {projects.map((p) => (
                <ProjectCard key={p.title} project={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="p-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Achievements</h2>
            <div className="space-y-4">
              {achievements.map((a, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white dark:bg-gray-700 rounded-md shadow flex items-start gap-4"
                >
                  <div className="text-sm font-semibold w-20">{a.year}</div>
                  <div>
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-sm">{a.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="p-12 bg-gray-200 dark:bg-gray-800">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Contact</h2>

            {/* Replace the action with your Formspree or EmailJS endpoint */}
            <form
              action="https://formspree.io/f/your-form-id"
              method="POST"
              className="flex flex-col gap-3"
            >
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
              />
              <textarea
                name="message"
                placeholder="Message"
                rows="5"
                className="p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
              />
              <button className="w-max px-5 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">
                Send Message
              </button>
            </form>

            <div className="mt-6 flex items-center gap-4 text-2xl">
              <a href="https://github.com/your-github-username" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/your-linkedin" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href="mailto:your.email@domain.com">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
