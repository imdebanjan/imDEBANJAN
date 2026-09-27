import React, { useState } from 'react';
import { experiences, currentlyExploring } from '../data/experience';
import { GraduationCap, Briefcase, CheckCircle2, Terminal } from 'lucide-react';

export const Experience = () => {
  const [activeRoadmapStep, setActiveRoadmapStep] = useState(3);

  return (
    <section id="experience" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono-code mb-3">
            <span>04 // EDUCATION & PRACTICE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Academic & Engineering Experience
          </h2>
          <div className="w-12 h-0.5 bg-slate-700 rounded-full mt-3 mb-4"></div>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            My formal engineering training at Coochbehar Government Engineering College and practical web engineering internships.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto space-y-8 mb-20">
          {experiences.map((exp) => {
            const isEducation = exp.type === 'education';

            return (
              <div
                key={exp.id}
                className="relative pl-6 sm:pl-8 border-l-2 border-slate-800/90 group hover:border-slate-700 transition-colors"
              >
                {/* Timeline node icon */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-950 border-2 border-slate-800 flex items-center justify-center transition-colors">
                  {isEducation ? (
                    <GraduationCap className="w-4 h-4 text-slate-300" />
                  ) : (
                    <Briefcase className="w-4 h-4 text-slate-300" />
                  )}
                </div>

                {/* Card Container */}
                <div className="p-6 sm:p-7 rounded-xl bg-slate-950/80 border border-slate-800/90 shadow-lg transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono-code px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 font-medium">
                          {exp.badge}
                        </span>
                        <span className="text-xs font-mono-code text-slate-400">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-slate-200 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-medium text-slate-300 flex items-center gap-2 mt-0.5">
                        <span>{exp.organization}</span>
                      </div>
                    </div>
                  </div>

                  {/* Focus Badge */}
                  <div className="inline-block text-xs font-mono-code text-slate-300 bg-slate-900/90 px-2.5 py-1 rounded-md border border-slate-800 mb-4">
                    Focus: {exp.focus}
                  </div>

                  {/* Narrative description */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  {/* Relevant work bullet list */}
                  {exp.relevantWork && (
                    <div className="space-y-2 pt-3 border-t border-slate-900">
                      <div className="text-xs font-mono-code text-slate-400 font-semibold uppercase tracking-wider mb-2">
                        Relevant Work & Deliverables
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {exp.relevantWork.map((work, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{work}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {exp.keyPoints && (
                    <div className="space-y-1.5 pt-3 border-t border-slate-900">
                      <div className="text-xs font-mono-code text-slate-400 font-semibold uppercase tracking-wider mb-2">
                        Core Foundations
                      </div>
                      {exp.keyPoints.map((pt, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Currently Exploring Interactive Flow */}
        <div className="pt-6">
          <div className="p-7 sm:p-8 rounded-xl bg-slate-950/80 border border-slate-800/90 shadow-xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-7 border-b border-slate-800/80 gap-3">
              <div>
                <div className="inline-flex items-center space-x-2 text-xs font-mono-code text-slate-400 mb-1">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>CONTINUOUS_LEARNING</span>
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Currently Exploring
                </h3>
              </div>
              <p className="text-xs font-mono-code text-slate-400 max-w-sm">
                Interactive engineering roadmap tracking my active technical deep-dives and architectural focus.
              </p>
            </div>

            {/* Interactive Roadmap Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              {currentlyExploring.map((step, idx) => {
                const isSelected = activeRoadmapStep === idx;

                return (
                  <div
                    key={step.title}
                    onClick={() => setActiveRoadmapStep(idx)}
                    className={`group/step relative p-3.5 rounded-lg border transition-colors cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-900/90 border-slate-600 shadow-sm'
                        : 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[10px] font-mono-code text-slate-400 font-semibold tracking-wider">
                          PHASE
                        </span>
                        <span
                          className={`text-[10px] font-mono-code px-1.5 py-0.5 rounded ${
                            isSelected
                              ? 'bg-slate-200 text-slate-950 font-bold'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          0{step.step}
                        </span>
                      </div>

                      <h4 className="text-sm font-semibold text-white tracking-tight mb-1 group-hover/step:text-slate-200 transition-colors">
                        {step.title}
                      </h4>

                      <div className="text-[11px] font-mono-code text-slate-400 mb-2">
                        {step.focus}
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {step.desc}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono-code text-slate-500">
                      <span>STATUS</span>
                      <span className="text-slate-300 font-medium">ACTIVE</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 text-center">
              <span className="text-xs font-mono-code text-slate-500">
                Java → Data Structures & Algorithms → Backend Engineering → System Design → Cloud & DevOps → AI Application Engineering
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
