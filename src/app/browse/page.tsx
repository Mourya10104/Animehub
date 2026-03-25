'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import AnimeCard from '@/components/AnimeCard';
import { Anime, searchAnime, getTopAnime } from '@/lib/jikan';
import { Search, Loader2 } from 'lucide-react';

export default function BrowsePage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitial = async () => {
      const top = await getTopAnime(24);
      setResults(top);
      setLoading(false);
    };
    fetchInitial();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const searchResults = await searchAnime(query, 24);
    setResults(searchResults);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-background text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 container mx-auto px-6">
        <h1 className="text-5xl font-black mb-8 tracking-tighter">BROWSE <span className="text-accent">LIBRARY</span></h1>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative mb-12 group">
          <input 
            type="text" 
            placeholder="Search for any anime (e.g. Naruto, One Piece...)" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-glass/20 border border-white/10 rounded-2xl py-6 px-16 text-xl focus:outline-none focus:border-accent/50 transition-all backdrop-blur-xl group-hover:bg-glass/30"
          />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500 group-hover:text-accent transition-colors" />
          <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 bg-accent px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all">
            Search
          </button>
        </form>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-12 h-12 text-accent animate-spin" />
            <p className="text-gray-400 font-medium">Fetching the best anime for you...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
            {results.map((anime, index) => (
              <AnimeCard key={anime.mal_id} anime={anime} index={index} />
            ))}
          </div>
        )}

        {!loading && results.length === 0 && (
          <div className="text-center py-24">
            <p className="text-2xl text-gray-500 font-medium">No results found for "{query}"</p>
          </div>
        )}
      </div>

      <footer className="py-12 border-t border-white/5 mt-24">
        <div className="container mx-auto px-6 text-center text-gray-600 text-sm">
          © 2024 AnimeHub. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}
