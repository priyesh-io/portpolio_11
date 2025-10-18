import React, { useState } from 'react';
import { projects } from '../data/mockData';
import { ExternalLink, Github } from 'lucide-react';

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const categories = ['All', 'Web Apps', 'Mobile Apps', 'AI/ML'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="relative py-16 md:py-24 px-4 sm:px-6 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-3 md:mb-4">
            Featured Projects
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] rounded-full mx-auto"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 md:px-6 md:py-2 rounded-lg font-medium text-xs sm:text-sm md:text-base transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-[#2B6CB0] dark:bg-[#6366F1] text-white scale-105'
                  : 'bg-[#E2E8F0] dark:bg-[#27272A] text-[#2D3748] dark:text-[#F3F4F6] hover:bg-[#2B6CB0] dark:hover:bg-[#6366F1] hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white dark:bg-[#27272A] rounded-xl overflow-hidden border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#2B6CB0] dark:hover:border-[#6366F1] transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-[#2D3748]/95 dark:bg-[#18181B]/95 transition-opacity duration-300 flex flex-col justify-center p-4 md:p-6 ${
                    hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="text-white text-xs sm:text-sm mb-2 md:mb-3">{project.longDescription}</p>
                  <p className="text-white text-xs font-semibold mb-1 md:mb-2">Your Role:</p>
                  <p className="text-white text-xs mb-2 md:mb-3">{project.role}</p>
                  <p className="text-white text-xs font-semibold mb-1 md:mb-2">Key Features:</p>
                  <ul className="text-white text-xs space-y-1">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-4 md:p-6">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-2">
                  {project.title}
                </h3>
                <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-80 mb-3 md:mb-4 text-xs sm:text-sm md:text-base">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 md:px-3 md:py-1 bg-[#E2E8F0] dark:bg-[#18181B] text-[#2D3748] dark:text-[#F3F4F6] text-xs rounded-full font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 md:gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#EF476F] dark:bg-[#FBBF24] text-white rounded-lg hover:opacity-90 transition-opacity duration-200"
                  >
                    <Github size={14} className="sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm font-medium">GitHub</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#2B6CB0] dark:bg-[#6366F1] text-white rounded-lg hover:opacity-90 transition-opacity duration-200"
                  >
                    <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm font-medium">Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;