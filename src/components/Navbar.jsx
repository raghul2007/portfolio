import React from "react";

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="flex items-center justify-between p-6 bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
          RS
        </div>
        <div className="font-semibold">Raghul R. Subramanian</div>
      </div>

      <div className="flex items-center space-x-4">
        <a href="#about" className="hidden md:inline">About</a>
        <a href="#projects" className="hidden md:inline">Projects</a>
        <a href="#achievements" className="hidden md:inline">Achievements</a>
        <a href="#contact" className="hidden md:inline">Contact</a>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-700 hover:opacity-90"
          aria-label="Toggle dark mode"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </nav>
  );
}
