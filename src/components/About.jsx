import React from 'react';
import { Shield, Lock, EyeOff, Zap } from 'lucide-react';
import GlassCard from './GlassCard';

const About = () => {
  return (
    <GlassCard delay={0.2} className="max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-neon-blue)]/10 mb-6 shadow-[0_0_30px_rgba(0,243,255,0.2)]">
          <Shield className="w-10 h-10 text-[var(--color-neon-blue)]" />
        </div>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
          About SecurePass AI
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          A next-generation password intelligence and cybersecurity analysis platform designed to keep your digital identity safe.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-black/30 p-6 rounded-xl border border-gray-800 hover:border-[var(--color-neon-blue)]/50 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="text-[var(--color-neon-blue)] w-6 h-6" />
            <h3 className="text-xl font-bold text-white">Military-Grade Security</h3>
          </div>
          <p className="text-gray-400 leading-relaxed">
            SecurePass uses advanced cryptographic algorithms (like `crypto.getRandomValues`) to generate passwords locally on your machine. Your data never leaves your browser unless you explicitly save it.
          </p>
        </div>

        <div className="bg-black/30 p-6 rounded-xl border border-gray-800 hover:border-[var(--color-neon-green)]/50 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <EyeOff className="text-[var(--color-neon-green)] w-6 h-6" />
            <h3 className="text-xl font-bold text-white">Breach Detection</h3>
          </div>
          <p className="text-gray-400 leading-relaxed">
            We integrate with the HaveIBeenPwned API using a secure k-Anonymity model (SHA-1 hashing). This ensures we can check if your password was leaked in a data breach without ever transmitting the actual password over the internet.
          </p>
        </div>

        <div className="bg-black/30 p-6 rounded-xl border border-gray-800 hover:border-pink-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-pink-400 w-6 h-6" />
            <h3 className="text-xl font-bold text-white">Real-Time Analysis</h3>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Our AI-powered analyzer uses the zxcvbn library to calculate precise password entropy and estimate crack times. It intelligently recognizes patterns like dates, common names, and sequential keystrokes.
          </p>
        </div>

        <div className="bg-black/30 p-6 rounded-xl border border-gray-800 hover:border-purple-500/50 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-purple-400 w-6 h-6" />
            <h3 className="text-xl font-bold text-white">Attack Simulation</h3>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Education is the first line of defense. The built-in simulator visually demonstrates how brute-force algorithms operate, helping users understand why length and complexity are crucial for password security.
          </p>
        </div>
      </div>

      <div className="mt-12 p-6 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 rounded-xl border border-blue-500/30 text-center">
        <h3 className="text-xl font-bold text-white mb-2">Built for the Modern Web</h3>
        <p className="text-gray-400">
          Powered by React, Vite, Tailwind CSS v4, and Supabase. Designed to be fast, responsive, and stunningly beautiful.
        </p>
      </div>
    </GlassCard>
  );
};

export default About;
