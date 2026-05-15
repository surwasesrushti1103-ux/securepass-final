import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, RefreshCw, Check } from 'lucide-react';
import GlassCard from './GlassCard';
import { generatePassword } from '../lib/utils';

const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    // Ensure at least one option is selected
    if (!Object.values(options).some(Boolean)) {
      setOptions({ ...options, lowercase: true });
    }
    setPassword(generatePassword(length, options));
  };

  useEffect(() => {
    handleGenerate();
  }, [length, options]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <GlassCard delay={0.2} className="h-full">
      <div className="flex items-center gap-3 mb-6">
        <RefreshCw className="text-[var(--color-neon-green)] w-8 h-8" />
        <h2 className="text-2xl font-bold">Secure Generator</h2>
      </div>

      <div className="space-y-6">
        {/* Output Box */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[var(--color-neon-green)] to-[var(--color-neon-blue)] rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
          <div className="relative flex items-center justify-between bg-black/80 px-4 py-4 rounded-xl border border-gray-700">
            <span className="font-mono text-xl tracking-wider truncate mr-4 text-white">
              {password}
            </span>
            <div className="flex gap-2">
              <button
                onClick={handleGenerate}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title="Regenerate"
              >
                <RefreshCw className="w-5 h-5 text-gray-400 hover:text-[var(--color-neon-green)]" />
              </button>
              <button
                onClick={copyToClipboard}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors relative"
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <Copy className="w-5 h-5 text-gray-400 hover:text-white" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm text-gray-400">Length</label>
              <span className="text-sm font-mono text-[var(--color-neon-green)]">{length}</span>
            </div>
            <input
              type="range"
              min="8"
              max="64"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full accent-[var(--color-neon-green)] h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'uppercase', label: 'A-Z' },
              { id: 'lowercase', label: 'a-z' },
              { id: 'numbers', label: '0-9' },
              { id: 'symbols', label: '!@#' },
            ].map(({ id, label }) => (
              <label key={id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-800 hover:border-gray-700 cursor-pointer transition-colors bg-black/20">
                <input
                  type="checkbox"
                  checked={options[id]}
                  onChange={(e) => setOptions({ ...options, [id]: e.target.checked })}
                  className="w-4 h-4 rounded bg-gray-800 border-gray-700 text-[var(--color-neon-green)] focus:ring-[var(--color-neon-green)] focus:ring-offset-gray-900"
                />
                <span className="text-sm font-medium">{label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default PasswordGenerator;
