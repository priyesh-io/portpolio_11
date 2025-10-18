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
    <section id="projects" className="relative py-24 px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] rounded-full mx-auto"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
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
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white dark:bg-[#27272A] rounded-xl overflow-hidden border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#2B6CB0] dark:hover:border-[#6366F1] transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-[#2D3748]/95 dark:bg-[#18181B]/95 transition-opacity duration-300 flex flex-col justify-center p-6 ${
                    hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="text-white text-sm mb-3">{project.longDescription}</p>
                  <p className="text-white text-xs font-semibold mb-2">Your Role:</p>
                  <p className="text-white text-xs mb-3">{project.role}</p>
                  <p className="text-white text-xs font-semibold mb-2">Key Features:</p>
                  <ul className="text-white text-xs space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-2">
                  {project.title}
                </h3>
                <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-80 mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[#E2E8F0] dark:bg-[#18181B] text-[#2D3748] dark:text-[#F3F4F6] text-xs rounded-full font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#EF476F] dark:bg-[#FBBF24] text-white rounded-lg hover:opacity-90 transition-opacity duration-200"
                  >
                    <Github size={16} />
                    <span className="text-sm font-medium">GitHub</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#2B6CB0] dark:bg-[#6366F1] text-white rounded-lg hover:opacity-90 transition-opacity duration-200"
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm font-medium">Live Demo</span>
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