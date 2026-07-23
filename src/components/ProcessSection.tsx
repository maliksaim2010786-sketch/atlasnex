import React from 'react';
import { GitCommit, ArrowRight, CheckCircle } from 'lucide-react';
import { PROCESS_STEPS, ProcessStep } from '../data/atlasnexData';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 relative bg-[#07090e] border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide">
            <GitCommit className="w-3.5 h-3.5 text-purple-400" />
            <span>How We Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Our Proven 5-Step <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              AI Implementation Process
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            A structured, risk-mitigated engineering lifecycle designed to turn complex business requirements into seamless, high-ROI AI deployments.
          </p>
        </div>

        {/* Process Steps Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((step: ProcessStep) => (
            <div
              key={step.number}
              className="running-light-card p-5 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Step Number Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-purple-400 font-mono tracking-tighter group-hover:scale-110 transition-transform">
                    {step.number}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-purple-500/60" />
                </div>

                {/* Step Title */}
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              {/* Deliverables */}
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest font-mono block">
                  Deliverables:
                </span>
                {step.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <CheckCircle className="w-3 h-3 text-purple-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
