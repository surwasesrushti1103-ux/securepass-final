import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, Square } from 'lucide-react';
import GlassCard from './GlassCard';

const Simulation = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [targetPassword, setTargetPassword] = useState('admin123');
  const [currentGuess, setCurrentGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [found, setFound] = useState(false);

  useEffect(() => {
    let intervalId;
    
    if (isRunning && !found) {
      intervalId = setInterval(() => {
        setAttempts(prev => prev + 1);
        
        // Mock a dictionary / brute force progression
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        let mockGuess = '';
        if (attempts > 100 && Math.random() > 0.95) {
            mockGuess = targetPassword; // Simulate finding it
            setFound(true);
            setIsRunning(false);
        } else {
            for (let i = 0; i < Math.min(8, targetPassword.length); i++) {
                mockGuess += chars[Math.floor(Math.random() * chars.length)];
            }
        }
        setCurrentGuess(mockGuess);
      }, 50); // fast loop
    }

    return () => clearInterval(intervalId);
  }, [isRunning, found, attempts, targetPassword]);

  const toggleSimulation = () => {
    if (!isRunning && found) {
      setAttempts(0);
      setFound(false);
    }
    setIsRunning(!isRunning);
  };

  return (
    <GlassCard delay={0.3}>
      <div className="flex items-center gap-3 mb-6">
        <Terminal className="text-purple-400 w-8 h-8" />
        <h2 className="text-2xl font-bold">Attack Simulator</h2>
      </div>

      <div className="space-y-4">
        <div className="flex gap-4 items-center">
          <div className="flex-1">
            <label className="text-xs text-gray-400 block mb-1">Target Password</label>
            <input
              type="text"
              value={targetPassword}
              onChange={(e) => {
                setTargetPassword(e.target.value);
                setFound(false);
                setAttempts(0);
              }}
              disabled={isRunning}
              className="w-full bg-black/50 border border-gray-700 rounded p-2 text-sm text-gray-300 disabled:opacity-50"
            />
          </div>
          <button
            onClick={toggleSimulation}
            className={`mt-5 px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors ${
              isRunning ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-green-500/20 text-green-500 hover:bg-green-500/30'
            }`}
          >
            {isRunning ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isRunning ? 'Stop' : 'Start'}
          </button>
        </div>

        <div className="bg-black/80 rounded-lg p-4 font-mono text-sm border border-gray-800 h-40 flex flex-col relative overflow-hidden">
          <div className="text-gray-500 mb-2">$ ./bruteforce -t {targetPassword}</div>
          
          <div className="flex-1 overflow-y-auto flex flex-col justify-end">
            {isRunning || attempts > 0 ? (
              <div className="space-y-1">
                <div className="text-gray-400">Attempt {attempts.toLocaleString()}: <span className="text-red-400 ml-2">{currentGuess}</span></div>
              </div>
            ) : (
              <div className="text-gray-600 italic">Ready to start simulation...</div>
            )}
            
            {found && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 p-2 bg-green-500/20 border border-green-500/50 text-green-400 rounded text-center"
              >
                PASSWORD CRACKED IN {attempts.toLocaleString()} ATTEMPTS
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default Simulation;
