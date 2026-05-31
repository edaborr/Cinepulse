import { useState, useEffect } from 'react';

export const useMovies = () => {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    const fetchAllMovies = async () => {
      try {
        const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
        // Her kategoriden 3 sayfa çekerek veriyi 3 katına çıkarıyoruz
        const pages = [1, 2, 3];
        const categories = ['popular', 'now_playing', 'top_rated'];
        
        const endpoints: string[] = [];
        categories.forEach(cat => {
          pages.forEach(page => {
            endpoints.push(`https://api.themoviedb.org/3/movie/${cat}?api_key=${API_KEY}&language=tr-TR&page=${page}`);
          });
        });

        const responses = await Promise.all(endpoints.map(url => fetch(url).then(res => res.json())));
        
        // Tüm sonuçları tek havuzda topla
        const allMovies = responses.flatMap(data => data.results || []);
        
        // ID bazlı tekilleştirme (aynı film birden fazla listede olabilir)
        const uniqueMovies = Array.from(new Map(allMovies.map(movie => [movie.id, movie])).values());
        
        setMovies(uniqueMovies);
      } catch (error) {
        console.error("Film verileri çekilemedi:", error);
      }
    };

    fetchAllMovies();
  }, []);

  return movies;
};