import React, { useState } from 'react';
import { skills } from '../data/mockData';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState('frontend');

  const skillLogos = {
    React: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    HTML5: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    CSS3: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    Django: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
    Flask: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
    'RESTful APIs': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
    GraphQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg',
    Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    Docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    'VS Code': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
    Figma: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    Firebase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
    Supabase: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
    PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'
  };

  const renderSkills = (skillList) => {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
        {skillList.map((skill, index) => {
          const logo = skillLogos[skill.name];
          return (
            <div
              key={index}
              className="group p-4 md:p-6 bg-white dark:bg-[#27272A] rounded-xl border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#2B6CB0] dark:hover:border-[#6366F1] transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="flex flex-col items-center space-y-2 md:space-y-3">
                <div className="p-2 md:p-3 bg-[#E2E8F0] dark:bg-[#18181B] rounded-lg group-hover:bg-[#2B6CB0] dark:group-hover:bg-[#6366F1] transition-colors duration-300">
                  {logo ? (
                    <img src={logo} alt={skill.name} className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain" />
                  ) : (
                    <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-[#2B6CB0] dark:bg-[#6366F1] rounded" />
                  )}
                </div>
                <span className="text-[#2D3748] dark:text-[#F3F4F6] font-medium text-xs sm:text-sm text-center">
                  {skill.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section id="skills" className="relative py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-[#F8FAFC] dark:bg-[#18181B]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-3 md:mb-4">
            Technical Skills
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] rounded-full mx-auto"></div>
        </div>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8 md:mb-12 bg-white dark:bg-[#27272A] p-1 rounded-lg">
            <TabsTrigger
              value="frontend"
              className="text-xs sm:text-sm data-[state=active]:bg-[#2B6CB0] dark:data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all duration-200"
            >
              Frontend
            </TabsTrigger>
            <TabsTrigger
              value="backend"
              className="text-xs sm:text-sm data-[state=active]:bg-[#2B6CB0] dark:data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all duration-200"
            >
              Backend
            </TabsTrigger>
            <TabsTrigger
              value="tools"
              className="text-xs sm:text-sm data-[state=active]:bg-[#2B6CB0] dark:data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all duration-200"
            >
              Tools
            </TabsTrigger>
          </TabsList>

          <TabsContent value="frontend" className="mt-4 md:mt-6">
            {renderSkills(skills.frontend)}
          </TabsContent>

          <TabsContent value="backend" className="mt-4 md:mt-6">
            {renderSkills(skills.backend)}
          </TabsContent>

          <TabsContent value="tools" className="mt-4 md:mt-6">
            {renderSkills(skills.tools)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default SkillsSection;