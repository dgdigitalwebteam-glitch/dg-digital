import React from "react";

const projects = [
  {
    title: "E-Commerce Website",
    description: "Modern shopping platform with cart & checkout system.",
    tag: "React + Tailwind",
  },
  {
    title: "Business Landing Page",
    description: "High conversion landing page for digital services.",
    tag: "UI/UX Design",
  },
  {
    title: "Portfolio Website",
    description: "Personal branding site with smooth animations.",
    tag: "Frontend",
  },
  {
    title: "Agency Website",
    description: "Corporate website with service showcase sections.",
    tag: "Responsive Design",
  },
  {
    title: "Dashboard UI",
    description: "Admin panel with analytics and charts layout.",
    tag: "React UI",
  },
  {
    title: "Blog Platform",
    description: "Content publishing platform with clean typography.",
    tag: "Web App",
  },
];

export default function Portfolio() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="portfolio">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          My Portfolio
        </h2>
        <p className="text-white/60 mt-3">
          Some recent projects I have worked on
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition duration-300 hover:-translate-y-2"
          >
            {/* Tag */}
            <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
              {project.tag}
            </span>

            {/* Title */}
            <h3 className="text-xl font-semibold mt-4 group-hover:text-cyan-300">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-white/60 mt-2 text-sm leading-relaxed">
              {project.description}
            </p>

            {/* Button */}
            <button className="mt-5 text-sm text-cyan-400 hover:text-cyan-200 transition">
              View Details →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
