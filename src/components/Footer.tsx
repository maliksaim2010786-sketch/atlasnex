import React from 'react';
import { Bot, Phone, Mail, MapPin, ArrowUp, Linkedin, Twitter, Github, Facebook } from 'lucide-react';
import { COMPANY_INFO, AI_SERVICES } from '../data/atlasnexData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070a] text-slate-400 border-t border-slate-900 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-white font-mono tracking-wider flex items-center gap-2">
                  ATLASNEX
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    SDN. BHD.
                  </span>
                </span>
                <span className="text-[11px] text-slate-500 font-medium block uppercase tracking-wider">
                  Enterprise AI Solutions
                </span>
              </div>
            </a>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.aboutOverview}
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <a
                href={`tel:${COMPANY_INFO.phoneFormatted}`}
                className="flex items-center gap-2 text-slate-300 hover:text-purple-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-purple-400" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-blue-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="pt-3">
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono font-bold block mb-2">Connect With Us</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500 hover:bg-purple-950/60 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:scale-110 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500 hover:bg-purple-950/60 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:scale-110 transition-all duration-300"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500 hover:bg-purple-950/60 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:scale-110 transition-all duration-300"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500 hover:bg-purple-950/60 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:scale-110 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              AI Solutions
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {AI_SERVICES.map((service) => (
                <a
                  key={service.id}
                  href="#services"
                  className="hover:text-purple-300 transition-colors py-0.5"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Quick Navigation
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              <a href="#about" className="hover:text-purple-300 transition-colors">About ATLASNEX</a>
              <a href="#ai-estimator" className="hover:text-purple-300 transition-colors">AI Potential Calculator</a>
              <a href="#industries" className="hover:text-purple-300 transition-colors">Industries We Serve</a>
              <a href="#why-us" className="hover:text-purple-300 transition-colors">Why Choose ATLASNEX</a>
              <a href="#tech-stack" className="hover:text-purple-300 transition-colors">Technology Stack</a>
              <a href="#process" className="hover:text-purple-300 transition-colors">5-Step Process</a>
              <a href="#contact" className="hover:text-purple-300 transition-colors">Contact Us</a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-slate-300">ATLASNEX SDN. BHD.</strong> All rights reserved. Enterprise Artificial Intelligence Solutions.
          </p>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-purple-400" />
          </button>
        </div>

      </div>
    </footer>
  );
};
