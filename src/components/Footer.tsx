import React from 'react';
import { Sparkles, Github, Heart, ShieldCheck, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto py-8 text-xs text-slate-500 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Copyright */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cymbal-600 to-cymbal-400 flex items-center justify-center text-white font-bold text-xs shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="font-extrabold text-slate-800 text-sm">
              Cymbal<span className="text-cymbal-600">Mart</span> Shopping Agent
            </span>
            <p className="text-[11px] text-slate-400">
              AI Party Planner & Intelligent Budget Shopping Engine
            </p>
          </div>
        </div>

        {/* Developer & GitHub Info */}
        <div className="flex items-center gap-3">
          <span className="text-slate-500 flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> by
          </span>
          <a
            href="https://github.com/AnuradhaSunkara27"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-all border border-slate-200/80 shadow-2xs hover:shadow-xs group"
          >
            <Github className="w-4 h-4 text-slate-800 group-hover:scale-110 transition-transform" />
            <span>@AnuradhaSunkara27</span>
          </a>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-3 text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Production-Ready
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-500" /> Voice & Chat AI
          </span>
        </div>

      </div>
    </footer>
  );
};
