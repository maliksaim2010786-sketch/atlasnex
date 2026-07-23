import React from 'react';
import { BrainCircuit, Sliders, ShieldCheck, CheckCircle2, TrendingUp, Sparkles, Award } from 'lucide-react';
import { WHY_CHOOSE_US, ValuePillar } from '../data/atlasnexData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'BrainCircuit': return BrainCircuit;
      case 'Sliders': return Sliders;
      case 'ShieldCheck': return ShieldCheck;
      case 'CheckCircle2': return CheckCircle2;
      case 'TrendingUp': return TrendingUp;
      default: return Award;
    }
  };

  return (
    <section id="why-us" className="py-20 relative bg-[#07090e] border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            <span>Why Choose ATLASNEX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Engineered For <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              Enterprise AI Excellence
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We combine deep artificial intelligence engineering with practical enterprise execution to ensure your AI investments deliver tangible competitive advantage.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((pillar: ValuePillar) => {
            const IconComponent = getIcon(pillar.iconName);
            return (
              <div
                key={pillar.id}
                className="running-light-card p-6 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rgb-icon-container text-purple-300 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6 animate-spin-slow" />
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-full font-mono">
                      {pillar.highlight}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2 text-xs font-semibold text-purple-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ATLASNEX Standard</span>
                </div>
              </div>
            );
          })}

          {/* Bonus Callout Card */}
          <div className="bg-gradient-to-br from-purple-900/40 via-indigo-900/20 to-slate-900 border border-purple-500/40 rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-purple-300 uppercase tracking-widest font-mono">
                Get Started Today
              </span>
              <h3 className="text-xl font-bold text-white">
                Ready to Accelerate Your AI Journey?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Connect with ATLASNEX experts to discuss your business requirements, evaluate technical feasibility, and map your AI roadmap.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-6 w-full py-3 text-center text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl transition-colors shadow-lg shadow-purple-600/30"
            >
              Contact ATLASNEX AI Team
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
