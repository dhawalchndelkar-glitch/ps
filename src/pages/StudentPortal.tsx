import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, ShoppingBag, Clock, MapPin, Leaf, CreditCard, ChevronRight, CheckCircle2, History, Zap } from 'lucide-react';
import { useFirebase } from '@/src/context/FirebaseContext';
import { collection, query, where, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import Navbar from '@/src/components/Navbar';
import { cn } from '@/src/lib/utils';

export default function StudentPortal() {
  const { user, userData, db } = useFirebase();
  const [activeTab, setActiveTab] = useState('orders');
  const [hostel, setHostel] = useState(userData?.hostel || '');
  const [slot, setSlot] = useState('');
  const [items, setItems] = useState('');
  const [orders, setOrders] = useState<any[]>([]);
  const [isOrdering, setIsOrdering] = useState(false);

  useEffect(() => {
    if (!db || !user) return;
    const q = query(collection(db, 'orders'), where('studentId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [db, user]);

  const placeOrder = async () => {
    if (!hostel || !slot || !items) return;
    setIsOrdering(true);
    try {
      await addDoc(collection(db, 'orders'), {
        studentId: user?.uid,
        studentName: user?.displayName,
        hostel,
        slot,
        items,
        status: 'pending',
        createdAt: serverTimestamp(),
        carbonSaved: 0.45 // Estimate per consolidated order
      });
      setItems('');
      setActiveTab('orders');
    } catch (err) {
      console.error(err);
    } finally {
      setIsOrdering(false);
    }
  };

  const hostels = ['Hostel A (Aryabhatta)', 'Hostel B (Bhaskara)', 'Hostel C (C.V. Raman)', 'Girls Hostel 1'];
  const slots = ['7:00 PM - 8:00 PM', '8:00 PM - 9:00 PM', '9:00 PM - 10:00 PM', '10:00 PM - 11:00 PM'];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-28 pb-12 px-10">
      <Navbar />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-8 shadow-3xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-black text-2xl uppercase">
                {user?.displayName?.[0]}
              </div>
              <div>
                <h3 className="font-bold text-slate-950 dark:text-white leading-none tracking-tight">{user?.displayName}</h3>
                <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest leading-loose">Student Authority</span>
              </div>
            </div>

            <nav className="space-y-2">
              {[
                { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={20} /> },
                { id: 'orders', label: 'My Deliveries', icon: <ShoppingBag size={20} /> },
                { id: 'history', label: 'Analysis', icon: <History size={20} /> },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold transition-all",
                    activeTab === item.id 
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl" 
                      : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="slate-card h-64 flex flex-col justify-between">
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-500/20 blur-3xl rounded-full" />
            <div className="relative z-10">
               <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">Impact Score</p>
               <h3 className="text-4xl font-bold font-mono tracking-tighter">2.4 kg</h3>
               <p className="text-slate-500 text-xs mt-1">Monthly CO2 Offset</p>
            </div>
            <div className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">A+ Efficiency Rating</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-10">
          {activeTab === 'dashboard' && (
            <div className="space-y-10">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-4xl p-10 shadow-3xl">
                    <h2 className="text-3xl font-black text-slate-950 dark:text-white mb-8 tracking-tighter">New Delivery</h2>
                    <div className="space-y-8">
                       <div className="space-y-3">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Hostel Choice</label>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                           {hostels.map(h => (
                             <button
                               key={h}
                               onClick={() => setHostel(h)}
                               className={cn(
                                 "text-xs font-bold py-4 px-5 rounded-[20px] border transition-all text-left",
                                 hostel === h 
                                   ? "bg-emerald-50 border-emerald-500 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" 
                                   : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 bg-slate-50/50"
                               )}
                             >
                               {h}
                             </button>
                           ))}
                         </div>
                       </div>

                       <div className="space-y-3">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Target Window</label>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                           {slots.map(s => (
                             <button
                               key={s}
                               onClick={() => setSlot(s)}
                               className={cn(
                                 "text-xs font-bold py-4 px-5 rounded-[20px] border transition-all text-left",
                                 slot === s
                                   ? "bg-emerald-50 border-emerald-500 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" 
                                   : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 bg-slate-50/50"
                               )}
                             >
                               {s}
                             </button>
                           ))}
                         </div>
                       </div>

                       <div className="space-y-3">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Item Manifest</label>
                         <textarea 
                           className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 text-sm outline-none focus:border-emerald-500 transition-colors min-h-[120px] font-medium"
                           placeholder="Enter order details..."
                           value={items}
                           onChange={(e) => setItems(e.target.value)}
                         />
                       </div>

                       <button 
                         onClick={placeOrder}
                         className="w-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-black py-5 rounded-3xl shadow-xl flex items-center justify-center gap-2 group transition-all active:scale-95 disabled:opacity-30"
                         disabled={isOrdering || !hostel || !slot || !items}
                       >
                         Consolidate Order <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                       </button>
                    </div>
                 </div>

                 <div className="space-y-10">
                    <div className="glass-card p-10 ring-1 ring-white/20">
                       <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-6 flex items-center gap-2">
                         <MapPin size={22} className="text-emerald-600" /> Live Slots
                       </h3>
                       <div className="space-y-4">
                          {[
                            { name: '19:00 - 20:00', count: 14, status: '92% Full', color: 'bg-emerald-500' },
                            { name: '20:00 - 21:00', count: 8, status: 'In Transit', color: 'bg-blue-500' },
                          ].map((b, i) => (
                            <div key={i} className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 flex justify-between items-center shadow-sm">
                              <div>
                                <div className="text-sm font-bold tracking-tight">{b.name}</div>
                                <div className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mt-0.5">{b.status}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-xl font-black font-mono tracking-tighter">{b.count}</div>
                                <div className="text-[8px] text-slate-400 font-bold uppercase">Orders</div>
                              </div>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="slate-card p-10 h-64 flex flex-col justify-between">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[80px] rounded-full" />
                       <div>
                         <h3 className="font-bold text-2xl tracking-tighter mb-2">Same Day <br />Guarantee.</h3>
                         <p className="text-slate-400 text-xs leading-relaxed max-w-[180px]">
                           Orders placed before 10 PM are delivered same-night.
                         </p>
                       </div>
                    </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 shadow-xl space-y-8 min-h-[400px]">
               <div className="flex justify-between items-center">
                 <h2 className="text-3xl font-black text-zinc-900 dark:text-white">Active Orders</h2>
                 <span className="text-sm text-zinc-500 font-bold bg-zinc-100 dark:bg-zinc-800 px-4 py-1.5 rounded-full">{orders.length} total</span>
               </div>

               {orders.length === 0 ? (
                 <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                   <ShoppingBag size={48} className="mb-4 opacity-20" />
                   <p className="font-bold">No active orders found.</p>
                   <button onClick={() => setActiveTab('dashboard')} className="mt-4 text-emerald-500 font-bold hover:underline">Place your first order</button>
                 </div>
               ) : (
                 <div className="space-y-4">
                   {orders.map((order) => (
                     <div key={order.id} className="group bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 p-6 rounded-3xl flex flex-col md:flex-row justify-between gap-6 hover:border-emerald-500/30 transition-all">
                       <div className="flex gap-4">
                         <div className={cn(
                           "w-12 h-12 rounded-2xl flex items-center justify-center",
                           order.status === 'delivered' ? "bg-emerald-500 text-white" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"
                         )}>
                           {order.status === 'delivered' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                         </div>
                         <div>
                           <h4 className="font-bold text-zinc-900 dark:text-white line-clamp-1">{order.items}</h4>
                           <div className="text-xs text-zinc-500 flex items-center gap-2 mt-1 font-medium">
                             <MapPin size={12} /> {order.hostel} • <Clock size={12} /> {order.slot}
                           </div>
                         </div>
                       </div>
                       <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-none pt-4 md:pt-0">
                         <div className="text-right">
                           <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest">{order.status}</div>
                           <div className="text-[10px] text-zinc-400 mt-1 uppercase font-bold tabular-nums">ID: #{order.id.slice(0,6)}</div>
                         </div>
                         <button className="p-3 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 transition-colors">
                           <ChevronRight size={18} />
                         </button>
                       </div>
                     </div>
                   ))}
                 </div>
               )}
            </div>
          )}

          {activeTab === 'history' && (
             <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 shadow-xl min-h-[400px]">
                <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-8">Completed Deliveries</h2>
                <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                   <History size={48} className="mb-4 opacity-20" />
                   <p className="font-bold">Your delivery history will appear here.</p>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
