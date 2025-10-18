import React from 'react';
import { personalInfo } from '../data/mockData';

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left: Avatar - 2 columns */}
          <div className="md:col-span-2 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-[#2B6CB0] dark:border-[#6366F1]">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Priyesh&backgroundColor=2B6CB0,EF476F"
                  alt="Priyesh Singh Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Content - 3 columns */}
          <div className="md:col-span-3 space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-4">
                About Me
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] rounded-full"></div>
            </div>

            <div className="space-y-4">
              {personalInfo.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[#2D3748] dark:text-[#F3F4F6] text-lg leading-relaxed opacity-90"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Soft Skills */}
            <div className="pt-4">
              <h3 className="text-xl font-semibold text-[#2D3748] dark:text-[#F3F4F6] mb-3">
                Key Strengths
              </h3>
              <div className="flex flex-wrap gap-3">
                {personalInfo.softSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-[#2B6CB0] dark:bg-[#6366F1] text-white rounded-full text-sm font-medium hover:scale-105 transition-transform duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="pt-2">
              <h3 className="text-xl font-semibold text-[#2D3748] dark:text-[#F3F4F6] mb-3">
                Interests
              </h3>
              <div className="flex flex-wrap gap-3">
                {personalInfo.interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-[#E2E8F0] dark:bg-[#27272A] text-[#2D3748] dark:text-[#F3F4F6] rounded-full text-sm font-medium hover:bg-[#2B6CB0] hover:text-white dark:hover:bg-[#6366F1] transition-all duration-200 cursor-default"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;