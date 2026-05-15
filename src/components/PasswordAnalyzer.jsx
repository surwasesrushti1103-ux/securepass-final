import React, { useState, useEffect } from 'react';
import zxcvbn from 'zxcvbn';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';
import GlassCard from './GlassCard';
import { calculateEntropy, checkPwnedPassword } from '../lib/utils';

const PasswordAnalyzer = () => {
  const [password, setPassword] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [entropy, setEntropy] = useState(0);
  const [pwnedCount, setPwnedCount] = useState(null);
  const [isCheckingPwned, setIsCheckingPwned] = useState(false);

  useEffect(() => {
    if (password) {
      const result = zxcvbn(password);
      setAnalysis(result);
      setEntropy(calculateEntropy(password));
      
      const timeoutId = setTimeout(async () => {
        setIsCheckingPwned(true);
        const count = await checkPwnedPassword(password);
        setPwnedCount(count);
        setIsCheckingPwned(false);
      }, 500); // debounce API call
      
      return () => clearTimeout(timeoutId);
    } else {
      setAnalysis(null);
      setEntropy(0);
      setPwnedCount(null);
    }
  }, [password]);

  const getScoreColor = (score) => {
    switch (score) {
      case 0:
      case 1: return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]';
      case 2: return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]';
      case 3: return 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]';
      case 4: return 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]';
      default: return 'bg-gray-700';
    }
  };

  const getScoreLabel = (score) => {
    switch (score) {
      case 0:
      case 1: return 'Weak';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Strong';
      default: return '';
    }
  };

  return (
    <GlassCard delay={0.1}>
      <div className="flex items-center gap-3 mb-6">
        <Shield className="text-[var(--color-neon-blue)] w-8 h-8" />
        <h2 className="text-2xl font-bold">Real-time Analyzer</h2>
      </div>

      <div className="space-y-6">
        <div>
          <input
            type="text" // Using text to show the password clearly in demo
            placeholder="Type a password to analyze..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field text-xl"
          />
        </div>

        {password && analysis && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-6"
          >
            {/* Strength Meter */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Strength</span>
                <span className={`font-bold ${analysis.score >= 3 ? 'text-green-400' : analysis.score === 2 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {getScoreLabel(analysis.score)}
                </span>
              </div>
              <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden flex gap-1">
                {[0, 1, 2, 3].map((segment) => (
                  <motion.div
                    key={segment}
                    initial={{ width: 0 }}
                    animate={{ width: '25%' }}
                    className={`h-full rounded-full transition-all duration-500 ${segment <= analysis.score ? getScoreColor(analysis.score) : 'bg-transparent'}`}
                  />
                ))}
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/40 p-4 rounded-xl border border-gray-800">
                <div className="text-gray-400 text-sm mb-1">Entropy</div>
                <div className="text-2xl font-mono text-[var(--color-neon-blue)]">{entropy} <span className="text-sm">bits</span></div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl border border-gray-800">
                <div className="text-gray-400 text-sm mb-1">Crack Time</div>
                <div className="text-lg font-medium text-purple-400">
                  {analysis.crack_times_display.offline_fast_hashing_1e10_per_second}
                </div>
              </div>
            </div>

            {/* Breach Check */}
            <div className={`p-4 rounded-xl border ${pwnedCount > 0 ? 'bg-red-500/10 border-red-500/30' : pwnedCount === 0 ? 'bg-green-500/10 border-green-500/30' : 'bg-gray-800/30 border-gray-700'}`}>
              <div className="flex items-start gap-3">
                {isCheckingPwned ? (
                  <div className="animate-spin w-5 h-5 border-2 border-[var(--color-neon-blue)] border-t-transparent rounded-full mt-1" />
                ) : pwnedCount > 0 ? (
                  <ShieldAlert className="w-6 h-6 text-red-500 shrink-0" />
                ) : pwnedCount === 0 ? (
                  <ShieldCheck className="w-6 h-6 text-green-500 shrink-0" />
                ) : (
                  <Shield className="w-6 h-6 text-gray-500 shrink-0" />
                )}
                
                <div>
                  <h4 className="font-medium text-gray-200">Breach Detection</h4>
                  <p className="text-sm text-gray-400 mt-1">
                    {isCheckingPwned ? 'Checking HaveIBeenPwned database...' 
                      : pwnedCount > 0 ? `Warning: This password has appeared in ${pwnedCount.toLocaleString()} data breaches.` 
                      : pwnedCount === 0 ? 'Good news! This password hasn\'t been found in any known breaches.'
                      : 'Enter a password to check against known breaches.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Feedback & Suggestions */}
            {analysis.feedback.warning || analysis.feedback.suggestions.length > 0 ? (
              <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl">
                <div className="flex gap-2 text-yellow-500 mb-2 font-medium">
                  <AlertTriangle className="w-5 h-5" />
                  <h4>AI Suggestions</h4>
                </div>
                {analysis.feedback.warning && (
                  <p className="text-sm text-yellow-200/80 mb-2">{analysis.feedback.warning}</p>
                )}
                <ul className="list-disc list-inside text-sm text-yellow-200/60 space-y-1">
                  {analysis.feedback.suggestions.map((sug, i) => (
                    <li key={i}>{sug}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            
          </motion.div>
        )}
      </div>
    </GlassCard>
  );
};

export default PasswordAnalyzer;
