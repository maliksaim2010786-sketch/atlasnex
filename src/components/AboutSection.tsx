import React from 'react';
import { Bot, Brain, Sparkles, Eye, BarChart3, Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/atlasnexData';
import teamImgPath from '../assets/images/atlasnex_ai_team_1784811539176.jpg';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenConsultation }) => {
  const pillars = [
    {
      icon: Brain,
      title: 'Artificial Intelligence',
      desc: 'Smart algorithms driving autonomous reasoning, pattern recognition, and decisions.'
    },
    {
      icon: Sparkles,
      title: 'Large Language Models (LLMs)',
      desc: 'Generative intelligence automating document synthesis, chatbots, and enterprise knowledge.'
    },
    {
      icon: Eye,
      title: 'Computer Vision',
      desc: 'Real-time object detection, automated visual inspection, and image/video intelligence.'
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      desc: 'Executive dashboards, predictive modeling, and operational business reporting.'
    },
    {
      icon: Zap,
      title: 'Intelligent Automation',
      desc: 'AI agents, RPA, and automated approval workflows eliminating manual effort.'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Scalability',
      desc: 'Bank-grade security, cloud-native deployments, and strict SLA compliance.'
    },
  ];

  return (
    <section id="about" className="py-20 relative bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Badge */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide hover:scale-105 transition-transform">
            <Bot className="w-3.5 h-3.5 text-purple-400" />
            <span>About ATLASNEX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Building the Future with <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              Artificial Intelligence
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-2">
            {COMPANY_INFO.aboutFutureText}
          </p>
        </div>

        {/* Narrative, Image & Feature Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Narrative Card with RGB Border and Image Fallback */}
          <div className="lg:col-span-5 running-light-card p-6 sm:p-8 relative space-y-6 overflow-hidden group">
            
            <div className="relative h-48 rounded-xl overflow-hidden mb-4 border border-purple-500/30">
              <img
                src={teamImgPath}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop';
                }}
                alt="Flexo ATLASNEX AI Infrastructure"
                className="w-full h-full object-cover object-center animate-slow-pan group-hover:scale-110 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rgb-icon-container text-purple-300 shrink-0">
                <Bot className="w-5 h-5 animate-spin-slow" />
              </div>
              <h3 className="text-lg font-bold text-white">
                End-to-End AI Transformation Partner
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {COMPANY_INFO.aboutTeamText}
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {COMPANY_INFO.aboutDetailed}
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl transition-all duration-300 shadow-lg shadow-purple-600/30 hover:scale-105 active:scale-95 cursor-pointer border border-purple-400/30"
              >
                <span>Partner With Flexo ATLASNEX</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Pillars Grid with RGB Running Lights */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="running-light-card p-5 transition-all duration-300 hover:-translate-y-1.5 group cursor-pointer"
                >
                  <div className="w-10 h-10 rgb-icon-container text-purple-300 group-hover:scale-110 transition-all duration-300 mb-3">
                    <IconComp className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
