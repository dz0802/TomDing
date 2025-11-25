import React from 'react';
import { DetectionResult, ResultType } from '../utils/detectorLogic';

interface ResultDisplayProps {
  result: DetectionResult;
  name: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, name }) => {
  const getStyleConfig = () => {
    switch (result.type) {
      case ResultType.GENIUS:
        return {
          bg: 'bg-gradient-to-br from-yellow-950/80 to-amber-900/40',
          border: 'border-amber-500',
          text: 'text-amber-400',
          icon: '👑',
          shadow: 'shadow-amber-500/20',
          badge: 'bg-amber-500/20 text-amber-300 border-amber-500/50'
        };
      case ResultType.SHABI:
        return {
          bg: 'bg-gradient-to-br from-red-950/80 to-rose-900/40',
          border: 'border-red-500',
          text: 'text-red-400',
          icon: '🐷',
          shadow: 'shadow-red-500/20',
          badge: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
      case ResultType.NORMAL:
      default:
        return {
          bg: 'bg-gradient-to-br from-emerald-950/80 to-teal-900/40',
          border: 'border-emerald-500',
          text: 'text-emerald-400',
          icon: '🧠',
          shadow: 'shadow-emerald-500/20',
          badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
        };
    }
  };

  const config = getStyleConfig();

  return (
    <div className={`w-full relative overflow-hidden rounded-3xl border-2 ${config.border} ${config.bg} p-8 md:p-12 shadow-2xl ${config.shadow}`}>
      
      {/* Decorative Glow */}
      <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[100px] opacity-30 ${result.type === ResultType.SHABI ? 'bg-red-600' : 'bg-white'}`}></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
        
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className={`w-32 h-32 rounded-full border-4 ${config.border} flex items-center justify-center text-6xl bg-slate-900/50 shadow-inner`}>
            {config.icon}
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow text-center md:text-left space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-center md:justify-start">
            <h2 className="text-3xl font-bold text-white tracking-wide">{name}</h2>
            <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${config.badge}`}>
              {result.title}
            </span>
          </div>

          <div className="h-px w-full bg-slate-700/50"></div>

          <p className={`text-3xl md:text-4xl font-black ${config.text} leading-tight`}>
            {result.description}
          </p>
          
          <div className="pt-4 flex items-center justify-center md:justify-start gap-2">
             <span className="text-slate-500 font-mono text-sm">鉴定报告 ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;