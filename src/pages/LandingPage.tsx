import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, Shield, Zap, Recycle, Users, MapPin, BarChart3, Clock, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative px-12 pt-32 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-10 mb-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-3xl"
            >
              <h1 className="text-7xl md:text-8xl font-black text-slate-950 dark:text-white leading-[0.85] tracking-tighter mb-6 italic">
                Redesigning <br />
                Convenience <br />
                <span className="text-emerald-600 not-italic">Intelligently.</span>
              </h1>
              <p className="text-xl text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
                A smarter campus delivery system that reduces redundant trips, lowers carbon emissions, and improves delivery efficiency.
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-4">
              <div className="bg-emerald-100 dark:bg-emerald-950/30 px-8 py-6 rounded-[40px] border border-emerald-200 dark:border-emerald-900/50">
                <span className="block text-4xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">84%</span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider">Trip Reduction</span>
              </div>
              <div className="bg-blue-100 dark:bg-blue-950/30 px-8 py-6 rounded-[40px] border border-blue-200 dark:border-blue-900/50">
                <span className="block text-4xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">1.2t</span>
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-500 uppercase tracking-wider">Monthly CO2 Offset</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link to="/portal" className="col-span-1 lg:col-span-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-12 rounded-[40px] flex flex-col justify-between group overflow-hidden relative">
              <motion.div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full group-hover:bg-emerald-500/40 transition-all duration-700" />
              <div className="relative z-10">
                <h2 className="text-4xl font-black tracking-tighter mb-4">Start Your <br />First Slot.</h2>
                <div className="flex items-center gap-2 text-emerald-500 font-bold uppercase tracking-widest text-xs">
                  Place Order <ArrowRight size={16} />
                </div>
              </div>
              <div className="mt-20">
                <p className="text-slate-400 dark:text-slate-500 text-sm max-w-xs">Join thousands of students reducing campus congestion.</p>
              </div>
            </Link>

            <div className="glass-card p-12 flex flex-col justify-between">
              <h3 className="text-lg font-bold">Consolidated <br />Live Feed</h3>
              <div className="space-y-4 my-8">
                {[
                  { hostel: 'Hostel A', orders: 14, fill: 92 },
                  { hostel: 'Hostel B', orders: 8, fill: 64 },
                ].map((b, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>{b.hostel}</span>
                      <span>{b.fill}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 transition-all" style={{ width: `${b.fill}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/30 px-4 py-1.5 rounded-full self-start">LIVE STATS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-32 px-8 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">The Delivery Congestion Crisis</h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400">Current campus logistics are fragmented, inefficient, and environmentally taxing.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "20 Riders, 20 Orders", desc: "Redundant entries caused by uncoordinated individual orders.", icon: <Users /> },
              { title: "Peak Congestion", desc: "Gate traffic bottlenecks during lunch and dinner slots.", icon: <Clock /> },
              { title: "Inhumane Conditions", desc: "Riders waiting under harsh sun for small, low-pay trips.", icon: <Shield /> },
              { title: "High Emissions", desc: "Excessive fuel usage for repetitive short-distance trips.", icon: <Recycle /> },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-xl shadow-black/5"
              >
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-900 dark:text-white">
                  {stat.icon}
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{stat.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight leading-none">A Seamless 4-Step <br />Optimization Loop</h2>
              <p className="text-zinc-500 dark:text-zinc-400">We aggregate convenience into a sustainable system.</p>
            </div>

            <div className="space-y-8">
              {[
                { step: "01", title: "Place Your Order", desc: "Students select items and pick a delivery slot via the portal." },
                { step: "02", title: "Intelligent Batching", desc: "Our engine groups all orders for your hostel within the hour." },
                { step: "03", title: "Optimized Delivery", desc: "A single rider delivers dozens of orders to your hostel hub." },
                { step: "04", title: "Easy Collection", desc: "Scan your QR code at the shaded pickup point and you're done." },
              ].map((step, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <span className="text-3xl font-black text-emerald-500/20">{step.step}</span>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white">{step.title}</h4>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-zinc-900 rounded-[3rem] p-12 aspect-square flex flex-col justify-center items-center gap-8 relative overflow-hidden group">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                 className="absolute inset-0 opacity-10"
               >
                 <div className="w-full h-full border-[60px] border-emerald-500 border-dashed rounded-full" />
               </motion.div>

               <div className="grid grid-cols-2 gap-4 z-10">
                 {[1,2,3,4].map(n => (
                   <motion.div 
                     key={n}
                     whileHover={{ scale: 1.1 }}
                     className="w-32 h-32 bg-zinc-800 rounded-3xl border border-zinc-700 flex flex-col items-center justify-center text-white"
                   >
                     <Users size={32} className="text-emerald-500" />
                     <span className="text-[10px] font-bold uppercase mt-2">Order {n}</span>
                   </motion.div>
                 ))}
               </div>
               <div className="w-full h-1 bg-zinc-800 rounded-full z-10 relative">
                  <motion.div 
                    animate={{ left: ["0%", "100%", "0%"] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="absolute top-0 w-8 h-8 bg-emerald-500 text-white rounded-full -translate-y-1/2 flex items-center justify-center shadow-lg shadow-emerald-500/50"
                  >
                    <Truck size={14} />
                  </motion.div>
               </div>
               <div className="bg-emerald-500/10 border border-emerald-500/30 px-6 py-3 rounded-2xl z-10 backdrop-blur-md">
                 <span className="text-emerald-500 font-bold text-sm">Consolidated Hostel Batch</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Impact */}
      <section id="impact" className="py-32 bg-emerald-500 px-8 text-white text-center">
         <div className="max-w-4xl mx-auto space-y-12">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Leaf size={40} className="text-white" />
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-4">Same Convenience. <br />Smarter Logistics. <br />Lower Emissions.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12">
               <div>
                 <div className="text-5xl font-black mb-2">1,200+</div>
                 <div className="text-emerald-100 font-medium">Daily Trips Saved</div>
               </div>
               <div>
                 <div className="text-5xl font-black mb-2">4.2 Tons</div>
                 <div className="text-emerald-100 font-medium">CO2 Saved Monthly</div>
               </div>
               <div>
                 <div className="text-5xl font-black mb-2">90%</div>
                 <div className="text-emerald-100 font-medium">Gate Congestion Reduced</div>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
