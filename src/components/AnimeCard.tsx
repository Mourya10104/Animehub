'use client';

import { motion } from 'framer-motion';
import { Anime } from '@/lib/jikan';
import Link from 'next/link';
import { Star } from 'lucide-react';

interface AnimeCardProps {
  anime: Anime;
  index: number;
}

export default function AnimeCard({ anime, index }: AnimeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <Link href={`/anime/${anime.mal_id}`}>
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl glass">
          <img 
            src={anime.images.jpg.large_image_url} 
            alt={anime.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-sm">{anime.score || 'N/A'}</span>
            </div>
            <h3 className="text-lg font-bold leading-tight mb-2">{anime.title}</h3>
            <div className="flex flex-wrap gap-2">
              {anime.genres.slice(0, 2).map(genre => (
                <span key={genre.name} className="text-[10px] uppercase tracking-wider font-bold bg-accent/20 text-accent px-2 py-1 rounded">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <h3 className="font-semibold text-gray-200 truncate group-hover:text-accent transition-colors">{anime.title}</h3>
          <p className="text-sm text-gray-500 truncate">{anime.year || 'Released'} • {anime.episodes || '?'} EPS</p>
        </div>
      </Link>
    </motion.div>
  );
}
