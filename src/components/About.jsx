import React, { useState } from 'react';
import { Cpu, Server, Network, Brain, Terminal, ArrowDown, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';

export const About = () => {
  const [activeStage, setActiveStage] = useState(3); // Default on Full-Stack Development

  const pipelineStages = [
    {
      id: "ece",
      label: "ECE",
      tag: "Hardware & Signals",
      desc: "Deep awareness of physical computation, memory constraints, electronics, and hardware-software synergy."
    },
    {
      id: "cs",
      label: "Computer Science",
      tag: "Theory & Algorithms",
      desc: "Strong grasp of algorithmic efficiency, data structures, network protocols, and operating systems."
    },
    {
      id: "se",
      label: "Software Engineering",
      tag: "Architecture & Code",
      desc: "Clean code principles, modular system design, version control, and dependable software lifecycles."
    },
    {
      id: "fullstack",
      label: "Full-Stack Development",
      tag: "End-to-End Systems",
      desc: "Core professional focus: React frontends, robust Node/FastAPI backends, databases, and deployment."
    },
    {
      id: "aiml",
      label: "AI / ML Applications",
      tag: "Applied Intelligence",
      desc: "Integrating intelligent LLM workflows, context retrieval (RAG), and machine learning into practical web tools."
    }
  ];

  return (
    <section id="about" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono-code mb-3">
            <span>01 // PROFILE & BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-0.5 bg-slate-700 rounded-full mt-3"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            <div className="p-6 sm:p-7 rounded-xl bg-slate-950/70 border border-slate-800/90 shadow-lg space-y-4">
              <p>
                I'm <span className="text-white font-medium">Debanjan Chakraborty</span>, a 4th-year B.Tech Electronics & Communication Engineering student with a strong interest in Computer Science and software engineering.
              </p>
              <p>
                My primary focus is <span className="text-slate-100 font-medium">Full-Stack Development</span>, where I work across frontend development, backend engineering, APIs, databases and deployment.
              </p>
              <p>
                I'm particularly interested in understanding complete software systems - how data moves through APIs, business logic, databases and infrastructure.
              </p>
              <p>
                Alongside software engineering, I'm passionate about <span className="text-slate-100 font-medium">Artificial Intelligence and Machine Learning</span> and enjoy exploring how AI can be integrated into practical applications.
              </p>
              <p className="text-slate-400 text-sm sm:text-base border-l-2 border-slate-700 pl-4 py-1 italic bg-slate-900/40 rounded-r-lg">
                My ECE background gives me an additional perspective on engineering, systems and the interaction between hardware and software.
              </p>
            </div>

            {/* Engineering Perspective Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300 text-xs font-mono-code font-semibold mb-1.5">
                  <Server className="w-4 h-4 text-slate-400" />
                  <span>SYSTEMS</span>
                </div>
                <p className="text-xs text-slate-400 leading-snug">
                  Holistic architecture from API design down to database transactions.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300 text-xs font-mono-code font-semibold mb-1.5">
                  <Cpu className="w-4 h-4 text-slate-400" />
                  <span>HARDWARE × CS</span>
                </div>
                <p className="text-xs text-slate-400 leading-snug">
                  ECE systems grounding that enhances low-level insight and optimization.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800">
                <div className="flex items-center space-x-2 text-slate-300 text-xs font-mono-code font-semibold mb-1.5">
                  <Brain className="w-4 h-4 text-slate-400" />
                  <span>APPLIED AI</span>
                </div>
                <p className="text-xs text-slate-400 leading-snug">
                  Practical embedding of LLMs into production developer tools.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Engineering Pipeline Visual */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-xl bg-slate-950/80 border border-slate-800/90 shadow-xl relative">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-mono-code text-slate-300 font-medium tracking-wider">
                    ENGINEERING_TRAJECTORY
                  </span>
                </div>
                <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                  PIPELINE FLOW
                </span>
              </div>

              {/* Visual flow: ECE ↓ Computer Science ↓ Software Engineering ↓ Full-Stack Development ↓ AI / ML Applications */}
              <div className="space-y-2">
                {pipelineStages.map((stage, idx) => {
                  const isSelected = activeStage === idx;
                  const isPrimary = stage.id === "fullstack";

                  return (
                    <React.Fragment key={stage.id}>
                      <div
                        onClick={() => setActiveStage(idx)}
                        className={`group relative p-3 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900/90 border-slate-600 shadow-sm'
                            : isPrimary
                            ? 'bg-slate-900/40 border-slate-700/80 hover:border-slate-600'
                            : 'bg-slate-900/20 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span
                              className={`w-6 h-6 rounded flex items-center justify-center font-mono-code text-xs font-bold ${
                                isSelected
                                  ? 'bg-slate-200 text-slate-950'
                                  : isPrimary
                                  ? 'bg-slate-800 text-slate-200 border border-slate-700'
                                  : 'bg-slate-900 text-slate-400 border border-slate-800'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <div>
                              <h4 className="text-sm font-semibold text-slate-100 tracking-wide flex items-center gap-2">
                                {stage.label}
                                {isPrimary && (
                                  <span className="text-[9px] font-mono-code px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                    CORE
                                  </span>
                                )}
                              </h4>
                              <p className="text-xs text-slate-400">{stage.tag}</p>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isSelected ? 'text-slate-200 translate-x-0.5' : 'text-slate-600'
                            }`}
                          />
                        </div>

                        {/* Expanded details when clicked / active */}
                        {isSelected && (
                          <div className="mt-3 pt-2.5 border-t border-slate-800 text-xs text-slate-300 leading-relaxed font-sans">
                            {stage.desc}
                          </div>
                        )}
                      </div>

                      {/* Visual downward connector arrow between stages */}
                      {idx < pipelineStages.length - 1 && (
                        <div className="flex justify-center py-0.5">
                          <ArrowDown className="w-3.5 h-3.5 text-slate-600" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-900 text-center">
                <span className="text-[11px] font-mono-code text-slate-500">
                  Click any stage to inspect engineering perspective
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
