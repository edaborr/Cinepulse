import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { useMovies } from '../hooks/useMovies';
import { useWatchlist } from '../hooks/useWatchlist';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const genreMap: { [key: number]: string } = {
  28: "Aksiyon", 12: "Macera", 16: "Animasyon", 35: "Komedi", 80: "Suç",
  18: "Drama", 10751: "Aile", 14: "Fantastik", 27: "Korku", 9648: "Gizem",
  10749: "Romantik", 878: "Bilim Kurgu", 53: "Gerilim", 37: "Western"
};

export default function PopularMovies() {
  const movies = useMovies();
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [sortBy, setSortBy] = useState<'rating' | 'default'>('default');
  const { addToWatchlist, watchlist } = useWatchlist();
  const { theme } = useTheme(); // Temayı çekiyoruz

  const handleMovieClick = async (movie: any) => {
    const API_KEY = "eb4ed5fd72b8ff146c57dac05636743f"; 
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}&language=tr-TR`);
      const data = await response.json();
      const trailer = data.results.find((v: any) => v.type === "Trailer" && v.site === "YouTube");
      setSelectedMovie({ ...movie, trailerKey: trailer?.key });
    } catch (error) {
      console.error("Fragman yüklenemedi", error);
      setSelectedMovie(movie);
    }
  };

  let filteredMovies = Array.isArray(movies) 
    ? (selectedGenre ? movies.filter((m: any) => m.genre_ids?.includes(selectedGenre)) : movies)
    : [];

  if (sortBy === 'rating') {
    filteredMovies = [...filteredMovies].sort((a, b) => b.vote_average - a.vote_average);
  }

  return (
    <div className={`min-h-screen ${theme.bg} text-slate-200 transition-colors duration-500`}>
      <Navbar />
      
      <div className="container mx-auto px-6 pt-32 pb-16">
        <h1 className={`text-3xl font-bold text-white mb-10 tracking-[0.25em] uppercase border-l-4 ${theme.accent} pl-4`}>
          Popüler İçerikler
        </h1>

        <div className="flex flex-wrap gap-4 mb-10 items-center">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <button onClick={() => setSelectedGenre(null)} className={`px-5 py-2 rounded-lg border text-sm transition-all ${selectedGenre === null ? `${theme.bgAccent} text-black ${theme.accent}` : 'border-cyber-metal-light hover:' + theme.accent}`}>Tümü</button>
            {[28, 878, 16, 35].map(genreId => (
              <button key={genreId} onClick={() => setSelectedGenre(genreId)} className={`px-5 py-2 rounded-lg border text-sm transition-all ${selectedGenre === genreId ? `${theme.bgAccent} text-black ${theme.accent}` : 'border-cyber-metal-light hover:' + theme.accent}`}>
                {genreMap[genreId]}
              </button>
            ))}
          </div>
          <select onChange={(e) => setSortBy(e.target.value as any)} className="bg-cyber-metal border border-cyber-metal-light p-2 rounded text-sm ml-auto">
            <option value="default">Sıralama: Varsayılan</option>
            <option value="rating">En Yüksek Puan</option>
          </select>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredMovies.map((movie: any) => {
              const isAdded = watchlist.some((item: any) => item.movie_id === movie.id);
              return (
                <motion.div 
                  layout 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }} 
                  key={movie.id} 
                  className={`cyber-panel group relative overflow-hidden rounded-lg cursor-pointer transition-transform duration-300 hover:scale-105 border ${theme.accent} bg-cyber-metal`}
                >
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <img 
                      src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} 
                      alt={movie.title} 
                      className="w-full h-full object-cover" 
                    />
                    <div className={`absolute top-2 right-2 bg-black/80 backdrop-blur border ${theme.accent} ${theme.text} text-[11px] font-bold px-2 py-1 rounded shadow-lg`}>
                      ★ {movie.vote_average?.toFixed(1) || '0.0'}
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                      <button onClick={() => handleMovieClick(movie)} className={`${theme.bgAccent} text-black font-bold py-2 rounded`}>FRAGMAN / DETAY</button>
                    </div>
                    {isAdded && <div className="absolute top-2 left-2 bg-red-500 p-1 rounded-full text-white text-[10px]">❤️</div>}
                  </div>

                  <div className="p-4 border-t border-cyber-metal-light">
                    <h3 className="text-sm font-semibold text-slate-100 truncate mb-2">{movie.title}</h3>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {movie.genre_ids?.slice(0, 2).map((id: number) => (
                        <span key={id} className="text-[9px] bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded uppercase">
                          {genreMap[id] || "Bilinmiyor"}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">IMDb Puanı</span>
                      <span className={`text-[12px] ${theme.text} font-bold`}>★ {movie.vote_average?.toFixed(1)}</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-1">
                      <div className={`h-full ${theme.bgAccent}`} style={{ width: `${(movie.vote_average || 0) * 10}%` }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {selectedMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`bg-cyber-metal border-2 ${theme.accent} p-8 rounded-xl max-w-3xl w-full relative max-h-[90vh] overflow-y-auto`}>
            <button onClick={() => setSelectedMovie(null)} className={`absolute top-4 right-4 ${theme.text} font-bold`}>[ KAPAT ]</button>
            <h2 className="text-3xl font-bold text-white mb-4">{selectedMovie.title}</h2>
            {selectedMovie.trailerKey ? (
              <div className="aspect-video w-full mb-6">
                <iframe className="w-full h-full rounded-lg" src={`https://www.youtube.com/embed/${selectedMovie.trailerKey}`} allowFullScreen></iframe>
              </div>
            ) : (
              <div className="aspect-video w-full mb-6 bg-black flex items-center justify-center text-slate-500 rounded-lg">Fragman bulunamadı.</div>
            )}
            <p className="text-slate-400 mb-6">{selectedMovie.overview}</p>
            <button onClick={() => { addToWatchlist(selectedMovie); alert('Listeye eklendi!'); setSelectedMovie(null); }} className={`w-full py-3 ${theme.bgAccent} text-black font-bold uppercase hover:bg-white transition-all`}>İzleme Listeme Ekle</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}