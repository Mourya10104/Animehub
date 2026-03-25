import Navbar from '@/components/Navbar';
import { getAnimeDetails } from '@/lib/jikan';
import { Star, Clock, Calendar, Hash } from 'lucide-react';

export default async function AnimeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const anime = await getAnimeDetails(parseInt(id));

  if (!anime) return <div>Anime not found</div>;

  return (
    <main className="min-h-screen bg-background text-white">
      <Navbar />
      
      {/* Hero Header */}
      <div className="relative h-[60vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
          <img 
            src={anime.images.jpg.large_image_url} 
            alt={anime.title} 
            className="w-full h-full object-cover opacity-30 blur-sm"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-20 pb-12 flex flex-col md:flex-row gap-8 items-end">
          <div className="w-64 aspect-[3/4] rounded-2xl overflow-hidden glass shadow-2xl shrink-0 hidden md:block border-4 border-white/10">
            <img src={anime.images.jpg.large_image_url} alt={anime.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-4">
              {anime.genres.map(genre => (
                <span key={genre.name} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-bold uppercase tracking-wider">
                  {genre.name}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">{anime.title}</h1>
            <div className="flex flex-wrap gap-6 text-gray-300 font-medium">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-xl font-bold">{anime.score || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{anime.year || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{anime.episodes || '?'} Episodes</span>
              </div>
              <div className="flex items-center gap-2">
                <Hash className="w-5 h-5" />
                <span>{anime.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-12 container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-black mb-6 tracking-tight uppercase">Synopsis</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-12">
              {anime.synopsis || 'No synopsis available for this anime.'}
            </p>
            
            <div className="flex gap-4">
              <button className="bg-accent px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all">
                Add to Watchlist
              </button>
              <button className="glass px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Watch Trailer
              </button>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">Quick Stats</h3>
              <ul className="space-y-4 text-gray-400">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Score</span>
                  <span className="text-white font-bold">{anime.score}</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Episodes</span>
                  <span className="text-white font-bold">{anime.episodes}</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Status</span>
                  <span className="text-white font-bold">{anime.status}</span>
                </li>
                <li className="flex justify-between">
                  <span>Year</span>
                  <span className="text-white font-bold">{anime.year || 'Unknown'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 mt-24">
        <div className="container mx-auto px-6 text-center text-gray-600 text-sm">
          © 2024 AnimeHub. Data provided by Jikan API.
        </div>
      </footer>
    </main>
  );
}
