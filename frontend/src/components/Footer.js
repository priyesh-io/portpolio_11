import React from 'react';
import { personalInfo } from '../data/mockData';
import { Mail, Linkedin, Github, Twitter, Download } from 'lucide-react';

const Footer = () => {
  const handleDownloadResume = () => {
    // Placeholder - user will add actual resume link later
    alert('Resume download will be available once you add your PDF file!');
  };

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' }
  ];

  return (
    <footer id="contact" className="relative bg-[#E2E8F0] dark:bg-[#27272A] py-12 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Contact Section */}
        <div className="mb-12 md:mb-16">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent">
                Let's Work Together
              </span>
            </h2>
            <p className="text-[#2D3748] dark:text-[#F3F4F6] text-sm sm:text-base md:text-lg opacity-80">
              I'm always open to new opportunities and collaborations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left Side - About Priyesh */}
            <div className="space-y-4 md:space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-3 md:mb-4">
                  <span className="bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent">
                    {personalInfo.name}
                  </span>
                </h3>
                <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-90 leading-relaxed text-sm sm:text-base">
                  {personalInfo.about[0]}
                </p>
              </div>

              {/* Resume Download Button */}
              <button
                onClick={handleDownloadResume}
                className="flex items-center gap-2 md:gap-3 px-5 py-2.5 md:px-6 md:py-3 bg-[#2B6CB0] dark:bg-[#6366F1] text-white rounded-lg hover:opacity-90 transition-all duration-300 hover:scale-105 text-sm sm:text-base"
              >
                <Download size={18} className="sm:w-5 sm:h-5" />
                <span className="font-medium">Download Resume</span>
              </button>

              {/* Email */}
              <div className="pt-2 md:pt-4">
                <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-70 text-xs sm:text-sm mb-2">
                  Or email me directly:
                </p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[#2B6CB0] dark:text-[#6366F1] font-medium hover:underline text-sm sm:text-base"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* Right Side - Connect With Me */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-4 md:mb-6">
                Connect With Me
              </h3>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {/* LinkedIn */}
                <a
                  href={`https://${personalInfo.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-4 md:p-6 bg-white dark:bg-[#18181B] rounded-xl border-2 border-[#E2E8F0] dark:border-[#18181B] hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white dark:hover:bg-[#0A66C2] transition-all duration-300 hover:scale-105 group"
                >
                  <Linkedin size={24} className="sm:w-7 sm:h-7 md:w-8 md:h-8 mb-2" />
                  <span className="font-medium text-xs sm:text-sm md:text-base">LinkedIn</span>
                </a>

                {/* GitHub */}
                <a
                  href={`https://${personalInfo.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-4 md:p-6 bg-white dark:bg-[#18181B] rounded-xl border-2 border-[#E2E8F0] dark:border-[#18181B] hover:border-[#333] hover:bg-[#333] hover:text-white dark:hover:bg-[#333] transition-all duration-300 hover:scale-105 group"
                >
                  <Github size={24} className="sm:w-7 sm:h-7 md:w-8 md:h-8 mb-2" />
                  <span className="font-medium text-xs sm:text-sm md:text-base">GitHub</span>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex flex-col items-center justify-center p-4 md:p-6 bg-white dark:bg-[#18181B] rounded-xl border-2 border-[#E2E8F0] dark:border-[#18181B] hover:border-[#EF476F] hover:bg-[#EF476F] hover:text-white dark:hover:bg-[#EF476F] transition-all duration-300 hover:scale-105 group"
                >
                  <Mail size={24} className="sm:w-7 sm:h-7 md:w-8 md:h-8 mb-2" />
                  <span className="font-medium text-xs sm:text-sm md:text-base">Email</span>
                </a>

                {/* Twitter */}
                <a
                  href={`https://${personalInfo.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-4 md:p-6 bg-white dark:bg-[#18181B] rounded-xl border-2 border-[#E2E8F0] dark:border-[#18181B] hover:border-[#000] hover:bg-[#000] hover:text-white dark:hover:bg-[#000] transition-all duration-300 hover:scale-105 group"
                >
                  <Twitter size={24} className="sm:w-7 sm:h-7 md:w-8 md:h-8 mb-2" />
                  <span className="font-medium text-xs sm:text-sm md:text-base">Twitter</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-[#2D3748]/20 dark:border-[#F3F4F6]/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-70 text-xs sm:text-sm text-center md:text-left">
              © 2025 {personalInfo.name}. Built with React & ❤️
            </p>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#2D3748] dark:text-[#F3F4F6] opacity-70 hover:opacity-100 hover:text-[#2B6CB0] dark:hover:text-[#6366F1] transition-all duration-200 text-xs sm:text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;