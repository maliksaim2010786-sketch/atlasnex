import React, { useState } from 'react';
import { 
  Building2, Landmark, Activity, Factory, ShoppingBag, Truck, 
  HardHat, Building, GraduationCap, Radio, Briefcase, Cpu,
  Check, ArrowRight, Layers
} from 'lucide-react';
import { INDUSTRIES_SERVED, IndustryItem } from '../data/atlasnexData';

interface IndustriesSectionProps {
  onSelectIndustry: (industryTitle: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onSelectIndustry }) => {
  const [activeTab, setActiveTab] = useState<string>(INDUSTRIES_SERVED[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return Building2;
      case 'Landmark': return Landmark;
      case 'Activity': return Activity;
      case 'Factory': return Factory;
      case 'ShoppingBag': return ShoppingBag;
      case 'Truck': return Truck;
      case 'HardHat': return HardHat;
      case 'Building': return Building;
      case 'GraduationCap': return GraduationCap;
      case 'Radio': return Radio;
      case 'Briefcase': return Briefcase;
      case 'Cpu': return Cpu;
      default: return Building2;
    }
  };

  const activeIndustry = INDUSTRIES_SERVED.find(ind => ind.id === activeTab) || INDUSTRIES_SERVED[0];
  const ActiveIcon = getIcon(activeIndustry.iconName);

  return (
    <section id="industries" className="py-20 relative bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide">
            <Layers className="w-3.5 h-3.5 text-purple-400" />
            <span>Industries We Serve</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Tailored AI Solutions Across <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              Key Market Sectors
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We deliver AI solutions across a wide range of industries, helping organizations embrace digital transformation and improve operational performance.
          </p>
        </div>

        {/* Tab Selection Grid */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {INDUSTRIES_SERVED.map((ind) => {
            const IconComponent = getIcon(ind.iconName);
            const isActive = ind.id === activeTab;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`p-3 rounded-xl text-left flex flex-col items-center sm:items-start gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'running-light-card shadow-lg shadow-purple-950/60'
                    : 'bg-slate-900/60 border border-slate-800/80 hover:border-purple-500/50 text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                <div className="p-2 rounded-lg rgb-icon-container text-purple-300">
                  <IconComponent className="w-4 h-4 animate-spin-slow" />
                </div>
                <span className="text-[11px] font-bold tracking-tight line-clamp-1">
                  {ind.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Detail Card Showcase */}
        <div className="mt-8 running-light-card p-6 sm:p-10 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-600/30 border border-purple-500/50 text-purple-300">
                  <ActiveIcon className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest font-mono">
                    Industry Deep Dive
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {activeIndustry.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeIndustry.description}
              </p>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider font-mono">
                  Primary Enterprise Use Cases:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeIndustry.keyUseCases.map((useCase, idx) => (
                    <div key={idx} className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                      <span className="text-xs text-slate-200 font-medium">{useCase}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 space-y-4 text-center">
              <h4 className="text-sm font-bold text-white">
                Looking for {activeIndustry.title} AI Solutions?
              </h4>
              <p className="text-xs text-slate-400">
                ATLASNEX offers tailored models and domain-specific integrations for {activeIndustry.title}.
              </p>
              <button
                onClick={() => onSelectIndustry(activeIndustry.title)}
                className="w-full py-3 px-4 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl transition-colors shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Industry Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
