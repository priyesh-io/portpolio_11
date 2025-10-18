import React, { useState, useEffect } from 'react';
import { personalInfo, technologies } from '../data/mockData';
import * as Icons from 'lucide-react';

const HeroSection = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Typewriter effect
  useEffect(() => {
    const currentTitle = personalInfo.titles[titleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseDuration = 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentTitle) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % personalInfo.titles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentTitle.substring(0, displayText.length - 1)
            : currentTitle.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  // Cursor blink
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 overflow-hidden">
      <div className="max-w-[1200px] w-full mx-auto z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-6">
            <p className="text-[#2D3748] dark:text-[#F3F4F6] text-lg opacity-80">
              Hi, I'm {personalInfo.name}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold min-h-[120px] md:min-h-[150px]">
              <span className="bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent">
                {displayText}
              </span>
              <span
                className={`bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent ${
                  showCursor ? 'opacity-100' : 'opacity-0'
                } transition-opacity`}
              >
                |
              </span>
            </h1>
          </div>

          {/* Right Column */}
          <div>
            <p className="text-[#2D3748] dark:text-[#F3F4F6] text-lg leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>
        </div>

        {/* Technology Icon Scroller */}
        <div className="mt-20 overflow-hidden">
          <div className="relative">
            <div className="flex animate-scroll space-x-12">
              {[...technologies, ...technologies].map((tech, index) => {
                const IconComponent = Icons[tech.icon] || Icons.Code;
                return (
                  <div
                    key={`${tech.name}-${index}`}
                    className="flex flex-col items-center space-y-2 min-w-[80px] group cursor-pointer"
                  >
                    <div className="p-4 bg-[#E2E8F0] dark:bg-[#27272A] rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2B6CB0] dark:group-hover:bg-[#6366F1] group-hover:text-white">
                      <IconComponent size={48} strokeWidth={1.5} />
                    </div>
                    <span className="text-sm text-[#2D3748] dark:text-[#F3F4F6] opacity-70">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;