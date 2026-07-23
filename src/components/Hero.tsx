import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ChevronRight, Bot, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/atlasnexData';
import { TypewriterHeading } from './TypewriterHeading';
import heroImgPath from '../assets/images/atlasnex_ai_hero_1784810852995.jpg';

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial-purple">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Enterprise Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-semibold tracking-wide shadow-inner hover:scale-105 transition-transform">
              <span className="flex h-2.5 w-2.5 rounded-full bg-purple-400 animate-ping" />
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span className="font-mono text-purple-200">MALAYSIA ENTERPRISE AI LEADER</span>
            </div>

            {/* Typewriter Slowly Revealed Main Heading with ATLASNEX SDN. BHD. */}
            <TypewriterHeading
              text="ATLASNEX SDN. BHD."
              gradientText="Enterprise AI Solutions"
              speedMs={50}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]"
            />

            {/* Sub-tagline */}
            <p className="text-lg md:text-xl font-medium text-purple-200/90 tracking-wide font-mono">
              {COMPANY_INFO.subTagline}
            </p>

            {/* Overview paragraph */}
            <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
              {COMPANY_INFO.aboutOverview}
            </p>

            {/* Checkmark Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {COMPANY_INFO.heroCheckmarks.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 font-medium hover:text-purple-300 transition-colors">
                  <div className="p-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/40">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons with hover effects */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenConsultation}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-full shadow-xl shadow-purple-600/30 hover:shadow-purple-500/60 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-purple-400/40"
              >
                <span>Book A Free Consultation</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 hover:text-white rounded-full border border-slate-700/80 hover:border-purple-500 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <span>Contact Us</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-200 underline underline-offset-4 ml-2 hover:scale-105 transition-all"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Hero Showcase Image with RGB Border & Slowmotion Floating Movement */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Decorative RGB Light Border Card Frame with Slow Motion Floating */}
            <div className="relative w-full max-w-lg rounded-2xl running-light-card p-1 shadow-2xl shadow-purple-950/60 group cursor-pointer animate-slow-float">
              
              <div className="relative bg-[#0b0f19] rounded-[15px] overflow-hidden">
                <img
                  src={heroImgPath}
                  onError={(e) => {
                    // Fallback to high-res Unsplash AI chip image if local asset path fails in deployment
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop';
                  }}
                  alt="Flexo ATLASNEX Enterprise AI Solutions"
                  className="w-full h-[380px] sm:h-[440px] object-cover object-center animate-slow-pan group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Floating Modern Stack Badge Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700/80 shadow-xl flex items-center justify-between group-hover:border-purple-500/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-purple-300">
                      <Cpu className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">Enterprise AI Stack</h4>
                      <p className="text-[11px] text-purple-300">LLMs • Computer Vision • MLOps</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2 py-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 rounded">
                      Enterprise Ready
                    </span>
                  </div>
                </div>

                {/* Floating Top Right Badge */}
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-purple-500/40 text-[11px] font-medium text-purple-200 flex items-center gap-1.5 shadow-lg">
                  <Zap className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
                  <span>Sub-Second Latency</span>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* Bottom Statistics Bar - Unified into one Combined RGB Light Dashboard Container */}
        <div className="mt-16 pt-8 border-t border-slate-800/80">
          <div className="running-light-card p-6 sm:p-8 shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-800/80">
              {COMPANY_INFO.stats.map((stat, idx) => (
                <div key={idx} className={`text-center space-y-1.5 ${idx !== 0 ? 'pt-4 md:pt-0 md:pl-4' : ''}`}>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-mono tracking-tight bg-gradient-to-r from-purple-400 via-indigo-200 to-blue-400 bg-clip-text text-transparent drop-shadow-md">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-purple-300/90 tracking-wider uppercase font-mono">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
