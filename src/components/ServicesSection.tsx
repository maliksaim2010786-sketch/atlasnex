import React, { useState } from 'react';
import { 
  Compass, Code2, Cpu, Sparkles, Zap, Eye, BarChart3, Layers, 
  CheckCircle2, Search, ArrowRight, ChevronRight, HelpCircle
} from 'lucide-react';
import { AI_SERVICES, ServiceItem } from '../data/atlasnexData';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Strategy', 'Core Engineering', 'LLMs & GenAI', 'Efficiency', 'Predictive AI', 'Visual AI'];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass': return Compass;
      case 'Code2': return Code2;
      case 'Cpu': return Cpu;
      case 'Sparkles': return Sparkles;
      case 'Zap': return Zap;
      case 'Eye': return Eye;
      case 'BarChart3': return BarChart3;
      case 'Layers': return Layers;
      default: return Sparkles;
    }
  };

  const filteredServices = AI_SERVICES.filter((service) => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.items.some(item => item.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (selectedCategory === 'All') return matchesSearch;
    return matchesSearch && service.badge.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  return (
    <section id="services" className="py-20 relative bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Our AI Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Tailored Enterprise <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              Artificial Intelligence Solutions
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            We design, develop, and deploy intelligent AI solutions tailored to your business objectives—combining advanced technologies with practical implementation to deliver measurable business outcomes.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-xl whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search services or capabilities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 text-xs text-slate-200 placeholder-slate-500 pl-9 pr-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

        </div>

        {/* Services Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
          {filteredServices.map((service: ServiceItem) => {
            const IconComponent = getIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="running-light-card p-6 sm:p-8 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Top Icon with RGB border */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rgb-icon-container text-purple-300 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6 animate-spin-slow" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-purple-400/90 font-mono mt-0.5 mb-3">
                    {service.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Sub-Items List */}
                  <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 mb-6">
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      {service.listTitle}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-slate-200 hover:text-white bg-slate-800/80 hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 rounded-xl border border-slate-700/80 hover:border-purple-400 hover:scale-102 active:scale-98 transition-all duration-300 shadow-lg cursor-pointer group/btn"
                >
                  <span>Inquire About {service.title}</span>
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
                </button>

              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-slate-900/40 rounded-2xl border border-slate-800">
            <HelpCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-slate-300 text-sm">No services found matching "{searchTerm}".</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="mt-3 text-xs text-purple-400 hover:underline font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
