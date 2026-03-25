'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Github, Facebook } from 'lucide-react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate validation and login
    alert('Login successful! Redirecting to home...');
    window.location.href = '/';
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate validation and signup
    alert('Registration successful! Please login to continue.');
    setIsLogin(true);
  };

  return (
    <main className="min-h-screen bg-background text-white flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center p-6 pt-32">
        <div className="w-full max-w-md relative">
          {/* Decorative Background Blur */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent opacity-20 blur-[100px]" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent-secondary opacity-10 blur-[100px]" />

          <div className="glass p-8 md:p-12 rounded-[2.5rem] relative z-10 overflow-hidden">
            {/* Toggle Header */}
            <div className="flex bg-white/5 p-1 rounded-2xl mb-10 relative">
              <motion.div 
                className="absolute top-1 bottom-1 bg-accent rounded-xl shadow-lg"
                initial={false}
                animate={{ 
                  left: isLogin ? '4px' : '50%',
                  right: isLogin ? '50%' : '4px'
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 text-sm font-bold z-10 transition-colors ${isLogin ? 'text-white' : 'text-gray-400'}`}
              >
                Login
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 text-sm font-bold z-10 transition-colors ${!isLogin ? 'text-white' : 'text-gray-400'}`}
              >
                Sign Up
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? 'login' : 'signup'}
                initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-3xl font-black mb-2 tracking-tighter">
                  {isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
                </h2>
                <p className="text-gray-400 mb-8 text-sm">
                  {isLogin ? 'Enter your credentials to access your library.' : 'Join the world\'s most passionate anime community.'}
                </p>

                <form className="space-y-4" onSubmit={isLogin ? handleLogin : handleSignup}>
                  {!isLogin && (
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input 
                        type="text" 
                        placeholder="Username"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-accent transition-all text-sm"
                      />
                    </div>
                  )}
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-accent transition-all text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="password" 
                      placeholder="Password"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-accent transition-all text-sm"
                    />
                  </div>
                  
                  {isLogin && (
                    <div className="flex justify-end">
                      <button className="text-xs text-accent hover:underline font-bold">Forgot Password?</button>
                    </div>
                  )}

                  <button className="w-full bg-accent hover:opacity-90 py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all mt-4">
                    {isLogin ? 'Sign In' : 'Create Account'}
                  </button>
                </form>

                <div className="flex items-center my-8 gap-4">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-[10px] uppercase tracking-widest font-black text-gray-500">Or Continue With</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="glass py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
                    <Github className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase">Github</span>
                  </button>
                  <button className="glass py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
                    <Facebook className="w-5 h-5 fill-white text-white" />
                    <span className="text-xs font-bold uppercase">Meta</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <footer className="py-8 text-center text-gray-600 text-[10px] uppercase font-bold tracking-widest">
        © 2024 AnimeHub • Built for Fans
      </footer>
    </main>
  );
}
