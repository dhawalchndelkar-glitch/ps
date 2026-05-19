import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Twitter, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-12 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col md:flex-row gap-12">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Partner Networks</p>
            <div className="flex flex-wrap gap-6 grayscale opacity-40">
              <span className="font-black italic text-xl tracking-tighter">BLINKIT</span>
              <span className="font-black italic text-xl tracking-tighter">ZEPTO</span>
              <span className="font-black italic text-xl tracking-tighter">INSTAMART</span>
            </div>
          </div>
          <div className="md:border-l md:border-slate-200 md:pl-12">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Worker Welfare</p>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">3 Active Shaded Hubs</span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-sm font-medium text-slate-400 max-w-xs italic">
            “Same Convenience. Smarter Logistics. Lower Emissions.”
          </p>
          <p className="text-[10px] text-slate-300 dark:text-slate-700 mt-2 font-bold uppercase tracking-widest">
            © 2026 Campus Consolidated Delivery
          </p>
        </div>
      </div>
    </footer>
  );
}
