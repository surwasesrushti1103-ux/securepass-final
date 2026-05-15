import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import GlassCard from './GlassCard';
import { Lock, User, Mail, Key } from 'lucide-react';

const Auth = ({ onAuthSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage('Check your email for the login link!');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onAuthSuccess();
      }
    } catch (error) {
      setMessage(error.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <GlassCard className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-neon-blue)]/20 mb-4 shadow-[0_0_15px_rgba(0,243,255,0.3)]">
            <Lock className="w-8 h-8 text-[var(--color-neon-blue)]" />
          </div>
          <h2 className="text-2xl font-bold">Secure Access</h2>
          <p className="text-gray-400 mt-2">Authenticate to access your dashboard</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field pl-10"
                placeholder="Email address"
              />
            </div>
          </div>
          
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Key className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-10"
                placeholder="Password"
              />
            </div>
          </div>

          {message && (
            <div className={`text-sm text-center p-2 rounded ${message.includes('error') || message.includes('Invalid') ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3"
          >
            {loading ? 'Processing...' : isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center space-y-4">
          <button
            onClick={() => { setIsSignUp(!isSignUp); setMessage(''); }}
            className="text-sm text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors"
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </button>
          
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-700"></div>
            <span className="flex-shrink-0 mx-4 text-gray-500 text-sm">Or</span>
            <div className="flex-grow border-t border-gray-700"></div>
          </div>
          
          <button
            onClick={() => onAuthSuccess({ guest: true })}
            className="w-full px-6 py-3 bg-gray-800/50 hover:bg-gray-700/80 border border-gray-600 text-white font-medium rounded-lg transition-all duration-300"
          >
            Continue as Guest (Demo Mode)
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default Auth;
