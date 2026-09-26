import React, { useState, useEffect } from 'react';
import { CheckCircle2, ChevronRight, Zap } from 'lucide-react';

export const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const bootSteps = [
    { text: "INITIALIZING DEBANJAN.CORE...", icon: "init" },
    { text: "LOADING ASSETS & STARFIELD MATRIX...", icon: "assets" },
    { text: "LOADING ENGINEERING STACK (REACT, NODE, FASTAPI)...", icon: "stack" },
    { text: "MOUNTING DISTRIBUTED API SYSTEMS & DATABASES...", icon: "db" },
    { text: "SYSTEM VERIFIED — LAUNCHING PORTFOLIO...", icon: "ready" }
  ];

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem('debanjan_portfolio_loaded');
    if (hasLoaded === 'true') {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(() => {
              sessionStorage.setItem('debanjan_portfolio_loaded', 'true');
              onComplete();
            }, 300);
          }, 200);
          return 100;
        }

        const next = prev + Math.floor(Math.random() * 9) + 4;
        const capped = Math.min(next, 100);

        if (capped < 25) setCurrentStepIndex(0);
        else if (capped < 50) setCurrentStepIndex(1);
        else if (capped < 75) setCurrentStepIndex(2);
        else if (capped < 95) setCurrentStepIndex(3);
        else setCurrentStepIndex(4);

        return capped;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      sessionStorage.setItem('debanjan_portfolio_loaded', 'true');
      onComplete();
    }, 150);
  };

  const filledBlocks = Math.floor((progress / 100) * 20);
  const emptyBlocks = 20 - filledBlocks;
  const barString = '█'.repeat(filledBlocks) + '░'.repeat(Math.max(0, emptyBlocks));

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] text-slate-200 transition-opacity duration-300 select-none px-4 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="System loading animation"
    >
      <div className="relative w-full max-w-lg p-6 sm:p-7 rounded-xl bg-slate-950/95 border border-slate-800 shadow-2xl font-mono-code text-sm">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
            <span className="w-2 h-2 rounded-full bg-slate-500"></span>
            <span className="ml-2 font-medium text-slate-300">DEBANJAN.CORE // v4.2.0</span>
          </div>
          <span className="text-slate-400 flex items-center gap-1">
            <Zap className="w-3 h-3 text-slate-400" />
            BOOTING
          </span>
        </div>

        {/* System identity banner */}
        <div className="mb-4">
          <div className="text-slate-500 text-xs tracking-wider uppercase mb-1">Target Identity</div>
          <div className="text-base sm:text-lg font-bold text-white tracking-wide flex items-center gap-2">
            DEBANJAN CHAKRABORTY
            <span className="text-xs px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
              FULL-STACK
            </span>
          </div>
        </div>

        {/* Boot Logs */}
        <div className="space-y-2 mb-6 min-h-[110px] text-xs">
          {bootSteps.slice(0, currentStepIndex + 1).map((step, idx) => (
            <div
              key={idx}
              className={`flex items-center space-x-2 transition-colors ${
                idx === currentStepIndex ? 'text-slate-200 font-medium' : 'text-slate-500'
              }`}
            >
              {idx < currentStepIndex ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
              )}
              <span className="truncate">{step.text}</span>
            </div>
          ))}
        </div>

        {/* Progress Bar & Counter */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 tracking-wider">BOOT PROGRESS</span>
            <span className="text-slate-200 font-bold">{progress}%</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-slate-300 text-xs tracking-widest overflow-hidden text-center select-none">
            <span>{barString}</span>
          </div>
        </div>

        {/* Action Skip Footer */}
        <div className="mt-6 flex items-center justify-between pt-3 border-t border-slate-900 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400" />
            STANDBY FOR MOUNT
          </span>
          <button
            onClick={handleSkip}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-none"
          >
            [ Skip Boot ]
          </button>
        </div>
      </div>
    </div>
  );
};
