import React from 'react';
import { Brain, Bot, Database, Camera, Cloud, Code, Terminal, Check } from 'lucide-react';
import { TECH_STACK, TechCategory } from '../data/atlasnexData';

export const TechStackSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Brain': return Brain;
      case 'Bot': return Bot;
      case 'Database': return Database;
      case 'Camera': return Camera;
      case 'Cloud': return Cloud;
      default: return Code;
    }
  };

  return (
    <section id="tech-stack" className="py-20 relative bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span>Technologies We Work With</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Cutting-Edge AI & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              Enterprise Technology Stack
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We leverage industry-leading frameworks, state-of-the-art AI architectures, cloud platforms, and MLOps tools to engineer reliable high-performance systems.
          </p>
        </div>

        {/* Tech Stack Categories Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK.map((techCat: TechCategory, idx) => {
            const IconComponent = getIcon(techCat.iconName);
            return (
              <div
                key={idx}
                className="running-light-card p-6 cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rgb-icon-container text-purple-300">
                    <IconComponent className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {techCat.category}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {techCat.description}
                    </p>
                  </div>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {techCat.techs.map((tech, tidx) => (
                    <span
                      key={tidx}
                      className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-200 text-xs font-medium flex items-center gap-1.5 hover:border-purple-500/40 hover:text-purple-300 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
