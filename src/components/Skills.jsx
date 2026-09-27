import React, { useState } from 'react';
import { skillCategories } from '../data/skills';
import { TechIcon } from './TechIcon';
import { CheckCircle, Code, Layers, Server, Database, Brain, Cloud, Cpu } from 'lucide-react';

const CATEGORY_ICONS = {
  Code,
  Layers,
  Server,
  Database,
  Brain,
  Cloud,
  Cpu
};

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCategories = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono-code mb-3">
            <span>02 // TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering Stack
          </h2>
          <div className="w-12 h-0.5 bg-slate-700 rounded-full mt-3 mb-4"></div>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            A comprehensive breakdown of technologies, frameworks, runtime environments, and computer science foundations I work with.
          </p>
        </div>

        {/* Minimal Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 font-mono-code text-xs">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-slate-100 text-slate-950 font-semibold border-slate-100'
                : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All Disciplines ({skillCategories.length})
          </button>
          {skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.icon];
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-slate-800 text-slate-100 font-medium border-slate-600'
                    : 'bg-slate-900/50 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5 opacity-80" />}
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const HeaderIcon = CATEGORY_ICONS[cat.icon];

            return (
              <div
                key={cat.id}
                className="group p-6 rounded-xl bg-slate-950/75 border border-slate-800/90 hover:border-slate-700 shadow-lg transition-colors flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-900">
                    <div className="flex items-center space-x-2.5">
                      {HeaderIcon && (
                        <div className="w-7 h-7 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 group-hover:text-white transition-colors">
                          <HeaderIcon className="w-3.5 h-3.5" />
                        </div>
                      )}
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-slate-200 transition-colors">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                      {cat.skills.length} skills
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-5 leading-relaxed font-sans">
                    {cat.description}
                  </p>

                  {/* List of Skills with Official Technology Logos */}
                  <div className="space-y-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group/item flex items-center justify-between p-2 rounded-lg bg-slate-900/30 hover:bg-slate-900/80 border border-slate-800/50 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center space-x-3 min-w-0 pr-2">
                          {/* Real Technology Vector Logo */}
                          <div className="w-7 h-7 rounded-md bg-slate-950 border border-slate-800/90 flex items-center justify-center p-1.5 shrink-0 group-hover/item:border-slate-700 transition-colors">
                            <TechIcon name={skill.iconKey || skill.name} className="w-full h-full object-contain" />
                          </div>

                          {/* Technology Name & Brief Description */}
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-medium text-slate-200 group-hover/item:text-white truncate">
                              {skill.name}
                            </div>
                            {skill.desc && (
                              <div className="text-[10px] text-slate-400 group-hover/item:text-slate-400 truncate">
                                {skill.desc}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Level Indicator Badge */}
                        <span className="shrink-0 text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-slate-900/80 text-slate-400 border border-slate-800">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Status */}
                <div className="mt-5 pt-3 border-t border-slate-900 flex items-center justify-between text-[11px] font-mono-code text-slate-500">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-slate-400" />
                    VERIFIED STACK
                  </span>
                  <span className="text-slate-500">PRODUCTION</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
