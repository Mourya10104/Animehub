export const JIKAN_API_BASE = 'https://api.jikan.moe/v4';

export interface Anime {
  mal_id: number;
  title: string;
  images: {
    jpg: {
      image_url: string;
      large_image_url: string;
    };
  };
  score: number;
  synopsis: string;
  genres: { name: string }[];
  year: number;
  episodes: number;
  status: string;
}

export async function getTopAnime(limit = 10) {
  const res = await fetch(`${JIKAN_API_BASE}/top/anime?limit=${limit}`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });
  const data = await res.json();
  return data.data as Anime[];
}

export async function searchAnime(query: string, limit = 20) {
  const res = await fetch(`${JIKAN_API_BASE}/anime?q=${query}&limit=${limit}`);
  const data = await res.json();
  return data.data as Anime[];
}

export async function getAnimeDetails(id: number) {
  const res = await fetch(`${JIKAN_API_BASE}/anime/${id}/full`);
  const data = await res.json();
  return data.data as Anime;
}
