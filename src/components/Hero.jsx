import React from 'react';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import picture1 from '../assets/picture-1.jpg';
import picture2 from '../assets/picture-2.jpeg';

export const Hero = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/imdebanjan',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/debanjan11',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      name: 'X',
      url: 'https://x.com/debanjantwt',
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      name: 'Email',
      url: 'mailto:debanjanchakraborty108@gmail.com',
      icon: <Mail className="w-4 h-4" />
    }
  ];

  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Picture 1 Cosmic Background: Understated, calming starlight backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
        <img
          src={picture1}
          alt="Starfield Background"
          className="w-full h-full object-cover object-center opacity-30 mix-blend-screen scale-102"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/80 via-[#030712]/90 to-[#030712]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-14">
          
          {/* Main Hero Content Column */}
          <div className="flex-1 text-center lg:text-left order-1">
            
            {/* Minimal Subdued Label */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-mono-code font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
              <span>FULL-STACK ENGINEER</span>
            </div>

            {/* Main Heading: Minimal, non-shiny, crisp typography */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] mb-5">
              Building software from <br className="hidden sm:inline" />
              <span className="text-slate-300 font-medium">
                idea to deployment.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed mb-4">
              I'm <strong className="text-white font-semibold">Debanjan Chakraborty</strong>, a 4th-year ECE student and Full-Stack Engineer passionate about building modern web applications, backend systems, APIs and practical AI-powered products.
            </p>

            {/* Secondary Text */}
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              I enjoy working across the stack - from frontend interfaces and backend architecture to databases, deployment and AI integration.
            </p>

            {/* Minimal Engineering CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
              <button
                onClick={() => handleScroll('projects')}
                className="group inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => handleScroll('contact')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-slate-900/70 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Social Links on Desktop */}
            <div className="hidden lg:flex items-center space-x-2.5 pt-2 text-xs font-mono-code text-slate-400">
              <span className="text-slate-500 tracking-wider">CONNECT:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-md bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-50" />
                </a>
              ))}
            </div>
          </div>

          {/* Profile Picture Column: Minimal, tasteful frame */}
          <div className="order-2 flex flex-col items-center lg:items-end justify-center w-full max-w-sm lg:max-w-md">
            <div className="relative group">
              {/* Profile Card Frame */}
              <div className="relative p-2 rounded-2xl bg-slate-950/80 border border-slate-800/90 shadow-xl transition-all duration-300">
                {/* Profile Photo */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-xl overflow-hidden bg-slate-900">
                  <img
                    src={picture2}
                    alt="Debanjan Chakraborty - Full-Stack Engineer"
                    className="w-full h-full object-cover object-top filter brightness-95 contrast-100"
                    loading="eager"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />
                </div>

                {/* Status Indicator: Available for opportunities */}
                <div className="mt-3 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-800/80 flex items-center justify-between font-mono-code text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500/90"></span>
                    <span className="text-slate-300 font-medium">Available for opportunities</span>
                  </div>
                  <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800">
                    B.Tech ECE
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile Social Links */}
            <div className="flex lg:hidden flex-wrap items-center justify-center gap-2 mt-6 font-mono-code text-xs text-slate-400">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400 active:text-slate-200"
                  aria-label={social.name}
                >
                  {social.icon}
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-50" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
