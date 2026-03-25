import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AnimeCard from '@/components/AnimeCard';
import { getTopAnime } from '@/lib/jikan';

export default async function Home() {
  const topAnime = await getTopAnime(12);

  return (
    <main className="min-h-screen bg-background selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />

      {/* Featured Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">
              FEATURED <span className="text-accent">TITLES</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Handpicked top-rated series and movies from our extensive library.
            </p>
          </div>
          <button className="glass px-8 py-3 rounded-full font-bold hover:bg-white hover:bg-opacity-5 transition-all self-start">
            View All Anime
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {topAnime.map((anime, index) => (
            <AnimeCard key={anime.mal_id} anime={anime} index={index} />
          ))}
        </div>
      </section>

      {/* Community Section (Premium Visual) */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5 -skew-y-3 transform origin-right" />
        <div className="container mx-auto px-6 relative z-10 bg-glass/20 p-12 md:p-24 rounded-[3rem] border border-white/5 backdrop-blur-3xl overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-20 blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tighter">
                READY TO JOIN THE <br />
                <span className="text-accent">REVOLUTION?</span>
              </h2>
              <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                Unlock personalized recommendations, track your progress, and connect with millions of fans worldwide.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all">
                  Join Now
                </button>
                <div className="flex items-center gap-4 px-6">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-gray-800" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-gray-400">Join 50k+ fans</span>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              {/* Optional: Add a high-end graphic or screenshot here */}
              <div className="relative aspect-square glass rounded-3xl p-1 overflow-hidden group">
                <img 
                  src="https://images6.alphacoders.com/131/1317674.png" 
                  alt="Community Graphic" 
                  className="w-full h-full object-cover rounded-[1.4rem] transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-background">
        <div className="container mx-auto px-6 text-center">
          <p className="text-3xl font-black mb-6 tracking-tighter">
            ANIME<span className="text-accent">HUB</span>
          </p>
          <div className="flex justify-center space-x-8 mb-8 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-gray-600 text-sm">© 2024 AnimeHub. Crafted with passion for the community.</p>
        </div>
      </footer>
    </main>
  );
}
