import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/mockData';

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

  const techLogos = [
    { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'React.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 overflow-hidden pt-20">
      <div className="max-w-[1200px] w-full mx-auto z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-4 md:space-y-6">
            <p className="text-[#2D3748] dark:text-[#F3F4F6] text-sm sm:text-base md:text-lg opacity-80">
              Hi, I'm {personalInfo.name}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold min-h-[100px] sm:min-h-[120px] md:min-h-[150px] leading-tight">
              <span className="bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent block">
                {displayText.split(' ')[0]}
              </span>
              <span className="bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent block">
                {displayText.split(' ').slice(1).join(' ')}
                <span
                  className={`${
                    showCursor ? 'opacity-100' : 'opacity-0'
                  } transition-opacity`}
                >
                  |
                </span>
              </span>
            </h1>
          </div>

          {/* Right Column */}
          <div>
            <p className="text-[#2D3748] dark:text-[#F3F4F6] text-sm sm:text-base md:text-lg leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>
        </div>

        {/* Technology Logo Scroller */}
        <div className="mt-12 md:mt-20 overflow-hidden relative">
          <div className="tech-scroll-container">
            <div className="tech-scroll-content">
              {[...techLogos, ...techLogos, ...techLogos].map((tech, index) => (
                <div
                  key={`${tech.name}-${index}`}
                  className="flex flex-col items-center space-y-2 min-w-[60px] sm:min-w-[80px] group cursor-pointer flex-shrink-0"
                >
                  <div className="p-2 sm:p-3 md:p-4 bg-[#E2E8F0] dark:bg-[#27272A] rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2B6CB0] dark:group-hover:bg-[#6366F1]">
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain"
                    />
                  </div>
                  <span className="text-xs sm:text-sm text-[#2D3748] dark:text-[#F3F4F6] opacity-70 text-center">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .tech-scroll-container {
          width: 100%;
          overflow: hidden;
        }
        
        .tech-scroll-content {
          display: flex;
          gap: 2rem;
          animation: scroll-continuous 40s linear infinite;
          width: fit-content;
        }
        
        @keyframes scroll-continuous {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }
        
        @media (max-width: 640px) {
          .tech-scroll-content {
            gap: 1rem;
            animation: scroll-continuous 30s linear infinite;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;