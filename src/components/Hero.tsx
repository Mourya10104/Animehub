'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Background (could be a video or high-res image later) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10" />
        <img 
          src="https://images.alphacoders.com/132/1323315.png" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-40 scale-105"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase mb-4 text-accent">Discover Your Next Obsession</h2>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
            UNLEASH THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary">ANIME HUB</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Experience a new level of anime discovery with our premium collection and real-time community insights.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="bg-accent hover:bg-opacity-80 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(106,61,232,0.4)]">
              Start Exploring
            </button>
            <button className="glass hover:bg-white hover:bg-opacity-10 px-10 py-4 rounded-full font-bold text-lg transition-all">
              Latest Reviews
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <span className="text-xs uppercase tracking-widest font-bold">Scroll Down</span>
        <div className="w-px h-10 bg-white" />
      </div>
    </section>
  );
}
