import React from 'react';
import { personalInfo } from '../data/mockData';
import { Mail, Linkedin, Github, Twitter, Instagram, Download } from 'lucide-react';

const ContactSection = () => {
  const handleDownloadResume = () => {
    // Placeholder - user will add actual resume link later
    alert('Resume download will be available once you add your PDF file!');
  };

  return (
    <section id="contact" className="relative py-24 px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent">
              Let's Work Together
            </span>
          </h2>
          <p className="text-[#2D3748] dark:text-[#F3F4F6] text-lg opacity-80">
            I'm always open to new opportunities and collaborations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Side - About Priyesh */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-[#2B6CB0] to-[#EF476F] dark:from-[#6366F1] dark:to-[#FBBF24] bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h3>
              <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-90 leading-relaxed">
                {personalInfo.about[0]}
              </p>
            </div>

            {/* Resume Download Button */}
            <button
              onClick={handleDownloadResume}
              className="flex items-center gap-3 px-6 py-3 bg-[#2B6CB0] dark:bg-[#6366F1] text-white rounded-lg hover:opacity-90 transition-all duration-300 hover:scale-105"
            >
              <Download size={20} />
              <span className="font-medium">Download Resume</span>
            </button>

            {/* Email */}
            <div className="pt-4">
              <p className="text-[#2D3748] dark:text-[#F3F4F6] opacity-70 text-sm mb-2">
                Or email me directly:
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-[#2B6CB0] dark:text-[#6366F1] font-medium hover:underline"
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* Right Side - Connect Options */}
          <div>
            <h3 className="text-2xl font-bold text-[#2D3748] dark:text-[#F3F4F6] mb-6">
              Connect With Me
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* LinkedIn */}
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-[#27272A] rounded-xl border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white dark:hover:bg-[#0A66C2] transition-all duration-300 hover:scale-105 group"
              >
                <Linkedin size={32} className="mb-2" />
                <span className="font-medium">LinkedIn</span>
              </a>

              {/* GitHub */}
              <a
                href={`https://${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-[#27272A] rounded-xl border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#333] hover:bg-[#333] hover:text-white dark:hover:bg-[#333] transition-all duration-300 hover:scale-105 group"
              >
                <Github size={32} className="mb-2" />
                <span className="font-medium">GitHub</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-[#27272A] rounded-xl border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#EF476F] hover:bg-[#EF476F] hover:text-white dark:hover:bg-[#EF476F] transition-all duration-300 hover:scale-105 group"
              >
                <Mail size={32} className="mb-2" />
                <span className="font-medium">Email</span>
              </a>

              {/* Twitter */}
              <a
                href={`https://${personalInfo.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-[#27272A] rounded-xl border-2 border-[#E2E8F0] dark:border-[#27272A] hover:border-[#000] hover:bg-[#000] hover:text-white dark:hover:bg-[#000] transition-all duration-300 hover:scale-105 group"
              >
                <Twitter size={32} className="mb-2" />
                <span className="font-medium">Twitter</span>
              </a>

              {/* Instagram */}
              <a
                href={`https://${personalInfo.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 flex flex-col items-center justify-center p-6 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] rounded-xl text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <Instagram size={32} className="mb-2" />
                <span className="font-medium">Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;