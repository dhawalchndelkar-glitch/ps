import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, MapPin, List, QrCode, CheckCircle2, ChevronRight, Navigation, Info, Package, Clock, Shield } from 'lucide-react';
import Navbar from '@/src/components/Navbar';
import { useFirebase } from '@/src/context/FirebaseContext';
import { cn } from '@/src/lib/utils';

export default function DeliveryWorker() {
  const { user } = useFirebase();
  const [activeBatch, setActiveBatch] = useState<any>(null);

  const batches = [
    { id: 'BATCH-420-A', hostel: 'Hostel A', orders: 18, slot: '7-8 PM', location: 'North Gate Hub', status: 'Ready to Pickup' },
    { id: 'BATCH-421-B', hostel: 'Hostel B', orders: 12, slot: '8-9 PM', location: 'Central Hub', status: 'Assigned' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-12 px-10 text-white selection:bg-emerald-500">
      <Navbar />

      <div className="max-w-5xl mx-auto space-y-16">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div className="space-y-3">
            <h1 className="text-6xl font-black tracking-tighter italic">Rider Hub.</h1>
            <p className="text-slate-500 font-medium">Hello, {user?.displayName || 'Partner'}. Dynamic consolidation is active for 2 slots.</p>
          </div>
          <div className="flex gap-2 bg-slate-900/50 p-2 rounded-3xl border border-slate-800">
             <button className="bg-emerald-600 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl">Assignments</button>
             <button className="px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-500">History</button>
          </div>
        </header>

        {/* Assignments Grid */}
        <section className="space-y-8">
           <div className="flex justify-between items-baseline px-2">
             <h3 className="text-lg font-bold tracking-tight uppercase tracking-widest text-slate-500">Active Work Loop</h3>
             <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full uppercase">Live Priority</span>
           </div>

           <div className="grid grid-cols-1 gap-6">
             {batches.map((batch) => (
               <motion.div 
                 key={batch.id}
                 layout
                 className={cn(
                   "p-10 rounded-4xl border transition-all cursor-pointer group relative overflow-hidden",
                   activeBatch?.id === batch.id 
                    ? "bg-slate-900 border-emerald-500/50 shadow-2xl" 
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                 )}
                 onClick={() => setActiveBatch(activeBatch?.id === batch.id ? null : batch)}
               >
                 <div className="flex flex-col lg:flex-row justify-between gap-10">
                    <div className="flex gap-8">
                       <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center text-emerald-500 shadow-inner group-hover:scale-105 transition-transform duration-500">
                         <div className="text-2xl font-black">{batch.hostel?.[0]}</div>
                       </div>
                       <div className="space-y-2">
                         <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{batch.status}</div>
                         <h4 className="text-3xl font-black tracking-tighter">{batch.hostel}</h4>
                         <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-500">
                           <span className="flex items-center gap-2 font-mono"><Clock size={16} /> {batch.slot}</span>
                           <span className="flex items-center gap-2"><Navigation size={16} /> {batch.location}</span>
                           <span className="bg-slate-800 px-4 py-1.5 rounded-full text-slate-300 font-black tabular-nums">{batch.orders} Consolidated</span>
                         </div>
                       </div>
                    </div>
                    <div className="flex flex-col justify-center gap-3">
                       <button className="bg-white text-slate-950 font-black px-10 py-5 rounded-3xl flex items-center justify-center gap-2 hover:bg-emerald-600 hover:text-white transition-all shadow-xl">
                         Capture Batch <ChevronRight size={20} />
                       </button>
                    </div>
                 </div>

                 {activeBatch?.id === batch.id && (
                   <motion.div 
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: "auto", opacity: 1 }}
                     className="mt-10 pt-10 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-10"
                   >
                     <div className="space-y-6">
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-2">Optimization Result</div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50">
                              <div className="text-2xl font-black font-mono text-emerald-400">84%</div>
                              <div className="text-[9px] font-bold text-slate-500 uppercase mt-1">Distance Saved</div>
                           </div>
                           <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50">
                              <div className="text-2xl font-black font-mono text-blue-400">18</div>
                              <div className="text-[9px] font-bold text-slate-500 uppercase mt-1">Units Aggregated</div>
                           </div>
                        </div>
                     </div>

                     <div className="bg-white rounded-4xl p-10 flex flex-col items-center justify-center gap-6">
                        <QrCode size={120} className="text-slate-900" />
                        <p className="text-slate-500 text-[10px] font-black uppercase text-center tracking-wider max-w-[200px]">
                          Scan at Central Hub for group validation
                        </p>
                     </div>
                   </motion.div>
                 )}
               </motion.div>
             ))}
           </div>
        </section>

        {/* Welfare Notice */}
        <section className="bg-emerald-500/5 border border-emerald-500/10 p-10 rounded-4xl flex flex-col md:flex-row items-center gap-10">
           <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center shrink-0">
             <Shield size={32} className="text-white" />
           </div>
           <div className="space-y-2 text-center md:text-left">
             <h4 className="font-bold text-xl text-emerald-600 tracking-tight leading-none uppercase tracking-tighter">Welfare Initiative.</h4>
             <p className="text-sm text-slate-500 leading-relaxed font-medium">
               Your transit efficiency is our priority. Shaded hubs with chilled water and reclining chairs are fully active at <span className="text-emerald-600 font-bold">North Gate and Hostel Central</span>.
             </p>
           </div>
        </section>
      </div>
    </div>
  );
}

function AlertCircle(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
