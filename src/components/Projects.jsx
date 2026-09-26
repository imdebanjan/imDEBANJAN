import React, { useState } from 'react';
import { projects } from '../data/projects';
import { ExternalLink, ArrowUpRight, ChevronDown, ChevronUp, Bot, Wallet, Users, Activity, Code2 } from 'lucide-react';
import { TechIcon } from './TechIcon';

export const Projects = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Brain': return <Bot className="w-4 h-4 text-slate-300" />;
      case 'Wallet': return <Wallet className="w-4 h-4 text-slate-300" />;
      case 'Users': return <Users className="w-4 h-4 text-slate-300" />;
      case 'Activity': return <Activity className="w-4 h-4 text-slate-300" />;
      default: return <Code2 className="w-4 h-4 text-slate-300" />;
    }
  };

  return (
    <section id="projects" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono-code mb-3">
            <span>03 // PORTFOLIO WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Things I've Built
          </h2>
          <div className="w-12 h-0.5 bg-slate-700 rounded-full mt-3 mb-4"></div>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Selected full-stack software applications, developer tooling, real-time collaboration engines, and backend telemetry systems.
          </p>
        </div>

        {/* 2-Column Grid on Desktop, 1-Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;

            return (
              <div
                key={project.id}
                className="group relative rounded-xl bg-slate-950/80 border border-slate-800/90 hover:border-slate-700 shadow-lg transition-colors flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 sm:p-7">
                  {/* Category Badge & Icon */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                        {getCategoryIcon(project.icon)}
                      </div>
                      <span className="text-xs font-mono-code px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300 font-medium">
                        {project.category}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono-code text-slate-500">
                      PRODUCTION
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5 group-hover:text-slate-200 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5 font-normal">
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 mb-5 text-xs text-slate-400">
                    {project.highlights.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <span className="text-slate-500 shrink-0 font-mono-code font-bold">›</span>
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills with Logos */}
                  <div className="pt-4 border-t border-slate-900/90 mb-4">
                    <div className="text-[11px] font-mono-code text-slate-500 uppercase tracking-wider mb-2">
                      Engineering Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <div
                          key={tech}
                          className="flex items-center space-x-1.5 px-2 py-0.5 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-mono-code"
                        >
                          <TechIcon name={tech} className="w-3.5 h-3.5" />
                          <span>{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Architecture & Flow Expander */}
                  {isExpanded && (
                    <div className="mt-3 p-3.5 rounded-lg bg-slate-900/60 border border-slate-800 font-mono-code text-xs space-y-2">
                      <div className="text-slate-200 font-semibold flex items-center justify-between pb-1 border-b border-slate-800">
                        <span>SYSTEM ARCHITECTURE</span>
                        <span className="text-[10px] text-slate-500">DATA PIPELINE</span>
                      </div>
                      <div className="text-slate-300 text-[11px]">
                        <span className="text-slate-500">Flow: </span>
                        {project.architecture.dataFlow}
                      </div>
                      {project.architecture.server && (
                        <div className="text-slate-300 text-[11px]">
                          <span className="text-slate-500">Backend: </span>
                          {project.architecture.server}
                        </div>
                      )}
                      {project.architecture.aiService && (
                        <div className="text-slate-300 text-[11px]">
                          <span className="text-slate-500">AI Service: </span>
                          {project.architecture.aiService}
                        </div>
                      )}
                      {project.architecture.database && (
                        <div className="text-slate-300 text-[11px]">
                          <span className="text-slate-500">Data Store: </span>
                          {project.architecture.database}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-3.5 bg-slate-950/90 border-t border-slate-900 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <TechIcon name="github" className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono-code text-slate-600">
                        Local / Staging
                      </span>
                    )}
                  </div>

                  {/* Architecture inspector toggle */}
                  <button
                    onClick={() => toggleExpand(project.id)}
                    className="flex items-center space-x-1 text-xs font-mono-code text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide Architecture' : 'Architecture'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
