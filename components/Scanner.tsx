import React from 'react';

const Scanner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-6">
      <div className="relative w-32 h-32">
        {/* Outer Ring */}
        <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-cyan-500 border-l-transparent rounded-full animate-spin"></div>
        {/* Inner Ring */}
        <div className="absolute inset-4 border-4 border-t-transparent border-r-purple-500 border-b-purple-500 border-l-transparent rounded-full animate-spin-slow"></div>
        {/* Core */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
             <span className="text-2xl animate-pulse">⚠️</span>
          </div>
        </div>
      </div>
      <div className="text-cyan-400 font-mono text-lg animate-pulse-fast tracking-widest">
        正在连接脑波数据库...
      </div>
      <div className="w-64 h-2 bg-slate-700 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 w-full animate-[shimmer_1.5s_infinite]"></div>
      </div>
    </div>
  );
};

export default Scanner;