import React, { useState } from 'react';
import { Calculator, Sparkles, TrendingUp, Clock, ShieldAlert, ArrowRight, CheckCircle } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../data/atlasnexData';

interface AiReadinessCalculatorProps {
  onOpenConsultationWithScope: (summary: string) => void;
}

export const AiReadinessCalculator: React.FC<AiReadinessCalculatorProps> = ({ onOpenConsultationWithScope }) => {
  const [teamSize, setTeamSize] = useState<number>(25);
  const [selectedIndustry, setSelectedIndustry] = useState<string>(INDUSTRIES_SERVED[0].title);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState<number>(12);
  const [primaryGoal, setPrimaryGoal] = useState<string>('Automate Workflows & Save Time');

  const goals = [
    'Automate Workflows & Save Time',
    'Enhance Decision Making with Predictive AI',
    'Build Generative AI Customer Assistants',
    'Integrate AI into Existing ERP/CRM'
  ];

  // Calculated estimates
  const estimatedHoursSavedPerMonth = Math.round(teamSize * (manualHoursPerWeek * 0.4) * 4);
  const estimatedCostSavingUSD = Math.round(estimatedHoursSavedPerMonth * 35);
  const calculatedReadinessScore = Math.min(98, Math.max(65, 70 + Math.round((teamSize / 5) + (manualHoursPerWeek * 1.2))));

  const handleBookWithAssessment = () => {
    const summary = `AI Readiness Assessment: Industry: ${selectedIndustry}, Team Size: ${teamSize}, Bottleneck Hours/Wk: ${manualHoursPerWeek}, Primary Goal: ${primaryGoal}. Est. Monthly Savings: $${estimatedCostSavingUSD.toLocaleString()} / ${estimatedHoursSavedPerMonth} Hours saved.`;
    onOpenConsultationWithScope(summary);
  };

  return (
    <section id="ai-estimator" className="py-20 relative bg-[#07090e] border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide">
            <Calculator className="w-3.5 h-3.5 text-purple-400" />
            <span>Interactive Tool</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Calculate Your Business <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              AI Potential & ROI Impact
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Estimate how much operational time and cost ATLASNEX custom AI solutions can save your enterprise.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center running-light-card p-6 sm:p-10 relative overflow-hidden">
          
          {/* Left Side: Input Sliders & Options */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Industry Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                1. Select Your Industry
              </label>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full bg-slate-950 text-xs text-slate-200 p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-purple-500 cursor-pointer"
              >
                {INDUSTRIES_SERVED.map((ind) => (
                  <option key={ind.id} value={ind.title}>
                    {ind.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Team Size Slider */}
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-300 mb-2 font-mono">
                <span>2. Team Size Impacted</span>
                <span className="text-purple-400 font-bold">{teamSize} Employees</span>
              </div>
              <input
                type="range"
                min={5}
                max={200}
                step={5}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-purple-500 bg-slate-800 rounded-lg cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>5 employees</span>
                <span>200+ employees</span>
              </div>
            </div>

            {/* Manual Hours Per Week Slider */}
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-300 mb-2 font-mono">
                <span>3. Repetitive Manual Hours / Week per Employee</span>
                <span className="text-purple-400 font-bold">{manualHoursPerWeek} Hours / Wk</span>
              </div>
              <input
                type="range"
                min={2}
                max={30}
                step={1}
                value={manualHoursPerWeek}
                onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                className="w-full accent-purple-500 bg-slate-800 rounded-lg cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>2 hrs/wk</span>
                <span>30 hrs/wk</span>
              </div>
            </div>

            {/* Primary Objective Radio Buttons */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                4. Primary Strategic Goal
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {goals.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setPrimaryGoal(g)}
                    className={`p-2.5 text-left text-xs rounded-xl border transition-all cursor-pointer ${
                      primaryGoal === g
                        ? 'bg-purple-950/80 border-purple-500/80 text-white font-medium'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Side: Estimated Results & AI Roadmap Recommendation */}
          <div className="lg:col-span-5 running-light-card p-6 relative space-y-6 shadow-2xl">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                Estimated Impact Output
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                High Potential
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                <div className="flex items-center justify-center gap-1 text-purple-400 mb-1">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-2xl font-black text-white font-mono">
                  {estimatedHoursSavedPerMonth.toLocaleString()}
                </div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase">
                  Hours Saved / Mo
                </div>
              </div>

              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                <div className="flex items-center justify-center gap-1 text-emerald-400 mb-1">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="text-2xl font-black text-white font-mono">
                  ${estimatedCostSavingUSD.toLocaleString()}
                </div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase">
                  Est. Monthly ROI
                </div>
              </div>
            </div>

            {/* AI Readiness Score Bar */}
            <div className="space-y-1.5 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300">ATLASNEX AI Readiness Index</span>
                <span className="text-purple-400 font-bold font-mono">{calculatedReadinessScore}%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${calculatedReadinessScore}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                Your enterprise profile in <strong className="text-slate-200">{selectedIndustry}</strong> matches key automation opportunities in ATLASNEX service pipelines.
              </p>
            </div>

            {/* Recommended Action */}
            <button
              onClick={handleBookWithAssessment}
              className="w-full py-3.5 px-4 text-xs font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-xl shadow-lg shadow-purple-600/30 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get Custom AI Implementation Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
