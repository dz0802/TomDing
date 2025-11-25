import React, { useState, useRef } from 'react';
import { detectIntelligence, DetectionResult } from './utils/detectorLogic';
import Scanner from './components/Scanner';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [name, setName] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [error, setError] = useState('');
  
  // Ref to scroll to result
  const resultRef = useRef<HTMLDivElement>(null);

  const handleStartScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('请输入姓名');
      return;
    }
    setError('');
    setIsScanning(true);
    setResult(null);

    // Fake scanning delay for dramatic effect
    setTimeout(() => {
      const detectionResult = detectIntelligence(name);
      setResult(detectionResult);
      setIsScanning(false);
      // Small delay to ensure DOM is updated before scrolling
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-cyan-500/30">
      {/* Background Effect */}
      <div className="fixed inset-0 bg-[url('https://picsum.photos/1920/1080?blur=10')] bg-cover bg-center opacity-20 pointer-events-none"></div>
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-950 pointer-events-none"></div>

      <div className="relative max-w-3xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center">
        
        {/* Header */}
        <header className="text-center mb-12 space-y-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-2xl">
            傻逼鉴定系统
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
            输入姓名，系统将通过高维混沌算法分析其智慧等级。
          </p>
        </header>

        {/* Input Section - Always Visible */}
        <div className="w-full bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl mb-12 transform transition-all hover:border-cyan-500/30">
          <form onSubmit={handleStartScan} className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative group">
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="在此输入姓名..."
                className="w-full bg-slate-900/80 text-white text-xl p-5 rounded-2xl border-2 border-slate-700 focus:border-cyan-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/20 transition-all placeholder-slate-600 font-bold"
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              disabled={isScanning || !name.trim()}
              className="md:w-auto w-full px-10 py-5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xl uppercase tracking-wider shadow-lg hover:shadow-cyan-500/25 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {isScanning ? '分析中...' : '开始鉴定'}
            </button>
          </form>
          {error && (
            <p className="text-red-400 text-sm font-semibold mt-3 ml-2 animate-pulse">
              ⚠️ {error}
            </p>
          )}
        </div>

        {/* Dynamic Content Section */}
        <div ref={resultRef} className="w-full min-h-[300px] flex justify-center">
          {isScanning ? (
            <Scanner />
          ) : result ? (
            <div className="w-full animate-bounce-in">
              <ResultDisplay result={result} name={name} />
            </div>
          ) : (
            <div className="text-slate-600 text-center py-10 font-mono text-sm border-t border-slate-800 w-full">
              等待输入指令...
            </div>
          )}
        </div>

      </div>

      <footer className="py-8 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} 智慧鉴定委员会</p>
      </footer>
    </div>
  );
};

export default App;