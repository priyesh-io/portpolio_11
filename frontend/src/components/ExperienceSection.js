import React from 'react';
import { experience } from '../data/mockData';
import { Briefcase, GraduationCap } from 'lucide-react';

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-[#F8FAFC] dark:bg-[#18181B]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-3 md:mb-4">
            Experience & Education
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] rounded-full mx-auto"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line - Hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-[#2B6CB0] dark:bg-[#6366F1]"></div>

          {/* Timeline Entries */}
          <div className="space-y-8 md:space-y-12">
            {experience.map((item, index) => (
              <div
                key={item.id}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-5/12">
                  <div className="bg-white dark:bg-[#27272A] p-4 md:p-6 rounded-xl border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#2B6CB0] dark:hover:border-[#6366F1] hover:shadow-xl transition-all duration-300">
                    {/* Date */}
                    <div className="text-[#2B6CB0] dark:text-[#6366F1] font-semibold mb-2 text-xs sm:text-sm md:text-base">
                      {item.date}
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-1">
                      {item.role || item.degree}
                    </h3>

                    {/* Company/Institution */}
                    <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-80 mb-3 md:mb-4 text-xs sm:text-sm md:text-base">
                      {item.company || item.institution}
                    </p>

                    {/* Achievements */}
                    <ul className="space-y-1.5 md:space-y-2">
                      {item.achievements.map((achievement, idx) => (
                        <li
                          key={idx}
                          className="text-[#2D3748] dark:text-[#F3F4F6] opacity-80 text-xs sm:text-sm flex items-start gap-2"
                        >
                          <span className="text-[#2B6CB0] dark:text-[#6366F1] mt-1">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-[#27272A] border-4 border-[#2B6CB0] dark:border-[#6366F1] rounded-full items-center justify-center z-10 hover:scale-125 transition-transform duration-300">
                  {item.type === 'work' ? (
                    <Briefcase size={18} className="md:w-5 md:h-5 text-[#2B6CB0] dark:text-[#6366F1]" />
                  ) : (
                    <GraduationCap size={18} className="md:w-5 md:h-5 text-[#2B6CB0] dark:text-[#6366F1]" />
                  )}
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;