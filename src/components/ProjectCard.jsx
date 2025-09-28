import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white dark:bg-gray-700 rounded-xl shadow p-4 flex flex-col"
    >
      <img
        src={project.image}
        alt={project.title + " screenshot"}
        className="w-full h-48 object-cover rounded-md"
      />
      <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm">{project.description}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-600 rounded-full">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm px-3 py-1 rounded-md border hover:bg-gray-100 dark:hover:bg-gray-600"
        >
          GitHub
        </a>
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm px-3 py-1 rounded-md bg-green-500 text-white hover:bg-green-600"
        >
          Live Demo
        </a>
      </div>
    </motion.div>
  );
}
