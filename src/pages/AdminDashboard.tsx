import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Users, Leaf, Truck, AlertTriangle, Search, Filter, Download, MoreHorizontal } from 'lucide-react';
import { useFirebase } from '@/src/context/FirebaseContext';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import Navbar from '@/src/components/Navbar';
import { cn } from '@/src/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function AdminDashboard() {
  const { db } = useFirebase();
  const [orders, setOrders] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);

  useEffect(() => {
    if (!db) return;
    const qOrders = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubOrders = onSnapshot(qOrders, (snapshot) => {
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qBatches = query(collection(db, 'batches'), orderBy('createdAt', 'desc'));
    const unsubBatches = onSnapshot(qBatches, (snapshot) => {
      setBatches(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubOrders();
      unsubBatches();
    };
  }, [db]);

  const chartData = [
    { name: 'Mon', savings: 12, orders: 45 },
    { name: 'Tue', savings: 18, orders: 62 },
    { name: 'Wed', savings: 15, orders: 58 },
    { name: 'Thu', savings: 24, orders: 85 },
    { name: 'Fri', savings: 32, orders: 110 },
    { name: 'Sat', savings: 28, orders: 95 },
    { name: 'Sun', savings: 20, orders: 72 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-28 pb-12 px-10">
      <Navbar />

      <div className="max-w-7xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
          <div className="space-y-4">
            <h1 className="text-6xl font-black text-slate-950 dark:text-white tracking-tighter italic">Authority Loop.</h1>
            <p className="text-xl text-slate-500 max-w-lg leading-relaxed">
              Monitoring real-time campus logistics and sustainability metrics.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="bg-emerald-100 dark:bg-emerald-950/30 px-8 py-6 rounded-[40px] border border-emerald-200 dark:border-emerald-900/50">
              <span className="block text-4xl font-bold text-emerald-700 font-mono tracking-tighter">42.5kg</span>
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Daily CO2 Saved</span>
            </div>
            <button 
               onClick={async () => {
                 const resp = await fetch('/api/ai/batch-simulation', {
                   method: 'POST',
                   headers: { 'Content-Type': 'application/json' },
                   body: JSON.stringify({ orders })
                 });
                 const data = await resp.json();
                 alert("AI Simulation Result:\n" + data.result);
               }}
               className="bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-10 py-6 rounded-[40px] font-black text-lg flex items-center gap-3 shadow-2xl active:scale-95 transition-all"
             >
               <TrendingUp size={24} /> Simulate Efficiency
             </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { label: "Active Slots", val: "12", delta: "LIVE FEED", icon: <Truck />, color: "bg-emerald-600" },
             { label: "Consolidated Units", val: "248", delta: "92% Full", icon: <BarChart3 />, color: "bg-blue-600" },
             { label: "Entries Avoided", val: "1,240", delta: "68% Reduction", icon: <Users />, color: "bg-slate-600" },
             { label: "Avg Delivery Fee", val: "-$0.45", delta: "Worker Win", icon: <Leaf />, color: "bg-emerald-700" },
           ].map((stat, i) => (
             <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-4xl shadow-3xl group">
               <div className="flex flex-col justify-between h-full">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8", stat.color)}>
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-4xl font-black text-slate-950 dark:text-white font-mono tracking-tighter mb-1">{stat.val}</div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                      <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded-full">{stat.delta}</span>
                    </div>
                  </div>
               </div>
             </div>
           ))}
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           <div className="lg:col-span-8 glass-card p-10">
             <div className="flex justify-between items-center mb-12">
               <div>
                 <h3 className="text-xl font-bold tracking-tight">Emissions Analytics</h3>
                 <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Sustainability Trajectory</p>
               </div>
               <div className="flex gap-2">
                 <button className="px-5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest">7 Days</button>
                 <button className="px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400">30 Days</button>
               </div>
             </div>
             
             <div className="h-[340px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }}
                      cursor={{ stroke: '#059669', strokeWidth: 2 }}
                    />
                    <Area type="monotone" dataKey="savings" stroke="#059669" strokeWidth={4} fillOpacity={1} fill="url(#colorSavings)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
           </div>

           <div className="lg:col-span-4 flex flex-col gap-8">
             <div className="slate-card flex flex-col justify-between h-full p-10">
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/20 blur-[100px] rounded-full" />
                <div className="relative z-10">
                   <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4">Campus Milestone</p>
                   <h3 className="text-3xl font-black mb-6 leading-none tracking-tighter">Net Zero <br />Hostel Loop</h3>
                   <p className="text-slate-400 text-sm leading-relaxed mb-10">
                     Our predictive model suggests logistics neutrality by October.
                   </p>
                </div>
                <div className="space-y-4 relative z-10">
                   <div className="flex justify-between items-end">
                     <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">72.4% Progress</span>
                   </div>
                   <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                     <motion.div 
                       initial={{ width: 0 }}
                       animate={{ width: "72.4%" }}
                       transition={{ duration: 2, ease: "easeOut" }}
                       className="h-full bg-emerald-500 rounded-full"
                     />
                   </div>
                </div>
             </div>
           </div>
        </div>

        {/* Active Batches Table */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl overflow-hidden shadow-3xl">
           <div className="p-10 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-6">
              <h3 className="text-2xl font-black text-slate-950 dark:text-white tracking-tighter italic">Active Consolidations.</h3>
              <div className="flex gap-4 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-72">
                   <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                   <input 
                     type="text" 
                     placeholder="Search batches..." 
                     className="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-[20px] text-sm outline-none focus:border-emerald-500 transition-all font-bold"
                   />
                </div>
                <button className="px-6 py-4 bg-slate-100 dark:bg-slate-800 rounded-[20px] border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-950 transition-colors">
                  <Filter size={20} />
                </button>
              </div>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                   <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Loop ID</th>
                   <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Drop Point</th>
                   <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Temporal Window</th>
                   <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Units</th>
                   <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Active State</th>
                   <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Control</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { id: 'B-7291', hostel: 'Hostel Alpha', slot: '19:00 - 20:00', count: 18, status: 'Preparing', state: 'bg-blue-500' },
                    { id: 'B-7292', hostel: 'Hostel Bravo', slot: '19:00 - 20:00', count: 12, status: 'On Way', state: 'bg-orange-500' },
                    { id: 'B-7293', hostel: 'Hostel Charlie', slot: '20:00 - 21:00', count: 8, status: 'In Hub', state: 'bg-emerald-500' },
                    { id: 'B-7294', hostel: 'Hostel Delta', slot: '19:00 - 20:00', count: 22, status: 'Delivered', state: 'bg-slate-300' },
                  ].map((batch, i) => (
                    <tr key={i} className="hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10 transition-colors">
                      <td className="px-10 py-6 font-bold text-slate-950 dark:text-white text-sm font-mono">{batch.id}</td>
                      <td className="px-10 py-6 font-bold text-slate-600 dark:text-slate-400 text-sm whitespace-nowrap">{batch.hostel}</td>
                      <td className="px-10 py-6 font-medium text-slate-500 dark:text-slate-500 text-sm">{batch.slot}</td>
                      <td className="px-10 py-6">
                        <span className="bg-slate-100 dark:bg-slate-800 px-4 py-1.5 rounded-full text-[10px] font-black tabular-nums tracking-widest uppercase">{batch.count} consolidated</span>
                      </td>
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-2">
                          <div className={cn("w-2 h-2 rounded-full", batch.state)} />
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-tight">{batch.status}</span>
                        </div>
                      </td>
                      <td className="px-10 py-6 text-right">
                        <button className="p-3 text-slate-400 hover:text-slate-900 transition-colors bg-slate-50 dark:bg-slate-950 rounded-xl">
                          <MoreHorizontal size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
}
