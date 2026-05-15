import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Shield, LayoutDashboard, Key, Terminal, LogOut, Code, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Auth from './components/Auth';
import PasswordAnalyzer from './components/PasswordAnalyzer';
import PasswordGenerator from './components/PasswordGenerator';
import Simulation from './components/Simulation';
import Dashboard from './components/Dashboard';
import About from './components/About';

function App() {
  const [session, setSession] = useState(null);
  const [guestMode, setGuestMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    if (guestMode) {
      setGuestMode(false);
      return;
    }
    await supabase.auth.signOut();
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analyzer', label: 'Analyzer', icon: Shield },
    { id: 'generator', label: 'Generator', icon: Key },
    { id: 'simulator', label: 'Simulator', icon: Terminal },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <div className="min-h-screen flex text-gray-100">
      {/* Sidebar Navigation */}
      <nav className="w-64 border-r border-gray-800 bg-black/50 backdrop-blur-xl p-6 flex flex-col hidden md:flex fixed h-full z-10">
        <div className="flex items-center gap-3 mb-12">
          <div className="relative">
            <div className="absolute inset-0 bg-[var(--color-neon-blue)] blur-lg opacity-50 rounded-full"></div>
            <Shield className="w-8 h-8 text-[var(--color-neon-blue)] relative z-10" />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            SecurePass AI
          </h1>
        </div>

        <div className="space-y-2 flex-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeTab === item.id 
                  ? 'bg-blue-500/10 text-[var(--color-neon-blue)] border border-blue-500/30 shadow-[0_0_15px_rgba(0,243,255,0.1)]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-6 space-y-4">
          <a href="#" className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
            <Code className="w-4 h-4" />
            <span>View Source</span>
          </a>
          {(session || guestMode) && (
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 lg:p-10 relative">
        <div className="max-w-6xl mx-auto">
          
          <header className="mb-10 flex justify-between items-center md:hidden">
             <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-[var(--color-neon-blue)]" />
                <h1 className="text-lg font-bold">SecurePass AI</h1>
             </div>
             {/* Mobile Menu Toggle could go here */}
          </header>

          {!(session || guestMode) ? (
             <AnimatePresence mode="wait">
               <motion.div
                 key="auth"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
               >
                 <Auth onAuthSuccess={(res) => {
                   if (res && res.guest) {
                     setGuestMode(true);
                   }
                 }} />
               </motion.div>
             </AnimatePresence>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'dashboard' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Dashboard />
                    <PasswordAnalyzer />
                    <PasswordGenerator />
                  </div>
                )}
                {activeTab === 'analyzer' && (
                  <div className="max-w-3xl mx-auto">
                    <PasswordAnalyzer />
                  </div>
                )}
                {activeTab === 'generator' && (
                  <div className="max-w-2xl mx-auto">
                    <PasswordGenerator />
                  </div>
                )}
                {activeTab === 'simulator' && (
                  <div className="max-w-3xl mx-auto">
                    <Simulation />
                  </div>
                )}
                {activeTab === 'about' && (
                  <div className="w-full">
                    <About />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
