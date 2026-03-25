import Navbar from '@/components/Navbar';
import AnimeCard from '@/components/AnimeCard';
import { getTopAnime } from '@/lib/jikan';

export default async function TrendingPage() {
  const trendingAnime = await getTopAnime(24);

  return (
    <main className="min-h-screen bg-background text-white">
      <Navbar />
      
      <div className="pt-32 pb-12 container mx-auto px-6">
        <h1 className="text-5xl font-black mb-8 tracking-tighter">TRENDING <span className="text-accent">NOW</span></h1>
        
        <p className="text-gray-400 text-lg mb-12">The most popular and talked-about anime this week.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {trendingAnime.map((anime, index) => (
            <AnimeCard key={anime.mal_id} anime={anime} index={index} />
          ))}
        </div>
      </div>

      <footer className="py-12 border-t border-white/5 mt-24">
        <div className="container mx-auto px-6 text-center text-gray-600 text-sm">
          © 2024 AnimeHub. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}
