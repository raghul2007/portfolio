import React from "react";

export default function Footer() {
  return (
    <footer className="p-6 text-center bg-gray-900 text-gray-300 mt-12">
      © {new Date().getFullYear()} Raghul R. Subramanian — Built with Next.js + Tailwind
    </footer>
  );
}
