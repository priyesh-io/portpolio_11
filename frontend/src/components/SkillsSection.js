import React, { useState } from 'react';
import { skills } from '../data/mockData';
import * as Icons from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState('frontend');

  const renderSkills = (skillList) => {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skillList.map((skill, index) => {
          const IconComponent = Icons[skill.icon] || Icons.Code;
          return (
            <div
              key={index}
              className="group p-6 bg-white dark:bg-[#27272A] rounded-xl border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#2B6CB0] dark:hover:border-[#6366F1] transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="p-3 bg-[#E2E8F0] dark:bg-[#18181B] rounded-lg group-hover:bg-[#2B6CB0] dark:group-hover:bg-[#6366F1] transition-colors duration-300">
                  <IconComponent
                    size={32}
                    className="text-[#2D3748] dark:text-[#F3F4F6] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <span className="text-[#2D3748] dark:text-[#F3F4F6] font-medium text-center">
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
    <section id="skills" className="relative py-24 px-8 bg-[#F8FAFC] dark:bg-[#18181B]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] rounded-full mx-auto"></div>
        </div>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12 bg-white dark:bg-[#27272A] p-1 rounded-lg">
            <TabsTrigger
              value="frontend"
              className="data-[state=active]:bg-[#2B6CB0] dark:data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all duration-200"
            >
              Frontend
            </TabsTrigger>
            <TabsTrigger
              value="backend"
              className="data-[state=active]:bg-[#2B6CB0] dark:data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all duration-200"
            >
              Backend
            </TabsTrigger>
            <TabsTrigger
              value="tools"
              className="data-[state=active]:bg-[#2B6CB0] dark:data-[state=active]:bg-[#6366F1] data-[state=active]:text-white transition-all duration-200"
            >
              Tools
            </TabsTrigger>
          </TabsList>

          <TabsContent value="frontend" className="mt-6">
            {renderSkills(skills.frontend)}
          </TabsContent>

          <TabsContent value="backend" className="mt-6">
            {renderSkills(skills.backend)}
          </TabsContent>

          <TabsContent value="tools" className="mt-6">
            {renderSkills(skills.tools)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default SkillsSection;