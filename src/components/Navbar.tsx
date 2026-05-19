import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShieldCheck, Leaf, Truck, UserCircle, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useFirebase } from '@/src/context/FirebaseContext';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, login, logout, userData } = useFirebase();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'How It Works', href: '/#how-it-works' },
    { name: 'Impact', href: '/#impact' },
  ];

  const portalLinks = user ? [
    { name: 'Dashboard', href: userData?.role === 'admin' ? '/admin' : userData?.role === 'worker' ? '/worker' : '/portal' }
  ] : [];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 pointer-events-none">
      <div className="w-full max-w-7xl px-10 flex items-center justify-between pointer-events-auto">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl transition-transform group-hover:scale-110">
            C
          </div>
          <span className="font-bold text-xl text-slate-900 dark:text-white tracking-tight uppercase">
            Campus<span className="text-emerald-600">Consolidate</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[...navLinks, ...portalLinks].map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-emerald-600",
                location.pathname === link.href ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:block">{userData?.displayName}</span>
              <button 
                onClick={logout}
                className="p-2 rounded-full hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={login}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Place Order
            </button>
          )}
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden p-2 text-zinc-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-24 left-6 right-6 p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl flex flex-col gap-4 pointer-events-auto md:hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href} 
                className="text-lg font-medium p-2 text-zinc-800 dark:text-zinc-200"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            {user ? (
              <button onClick={logout} className="p-2 text-left text-red-500 font-medium">Log out</button>
            ) : (
              <button onClick={login} className="bg-emerald-500 text-white p-4 rounded-2xl font-bold">Sign In</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
