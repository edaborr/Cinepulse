import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { useMovies } from '../hooks/useMovies';
import { useWatchlist } from '../hooks/useWatchlist';
import { useTheme } from '../context/ThemeContext';

const genreMap: { [key: number]: string } = {
  28: "Aksiyon", 12: "Macera", 16: "Animasyon", 35: "Komedi", 80: "Suç",
  18: "Drama", 10751: "Aile", 14: "Fantastik", 27: "Korku", 9648: "Gizem",
  10749: "Romantik", 878: "Bilim Kurgu", 53: "Gerilim", 37: "Western"
};

export default function Home() {
  const movies = useMovies();
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToWatchlist } = useWatchlist();
  const { theme } = useTheme();

  // HATA ÇÖZÜMÜ: Filtreleme değişkenini burada tanımlıyoruz
  const filteredMovies = Array.isArray(movies) 
    ? movies.filter((movie: any) => movie.title?.toLowerCase().includes(searchTerm.toLowerCase())) 
    : [];

  const handleMovieClick = async (movie: any) => {
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY || "eb4ed5fd72b8ff146c57dac05636743f"; 
    
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}&language=tr-TR`);
      const data = await response.json();
      const trailer = data?.results?.find((v: any) => v.type === "Trailer" && v.site === "YouTube");
      
      setSelectedMovie({ ...movie, trailerKey: trailer?.key || null });
    } catch (error) {
      console.error("Fragman yüklenemedi", error);
      setSelectedMovie({ ...movie, trailerKey: null });
    }
  };

  const heroMovie = Array.isArray(movies) && movies.length > 0 ? movies[Math.floor(Math.random() * movies.length)] : null;
  const categories = [28, 878, 16, 10749, 18, 35, 27];

  return (
    <div className={`min-h-screen ${theme.bg} text-slate-200 transition-colors duration-500`}>
      <Navbar />
      
      {/* HERO VİTRİN */}
      {heroMovie && (
        <section className="relative h-[85vh] w-full overflow-hidden mb-12">
          <img src={`https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`} className="w-full h-full object-cover opacity-50" alt="Hero" />
          <div className={`absolute inset-0 bg-gradient-to-t ${theme.bg.replace('bg-', 'from-')} via-transparent to-transparent`} />
          <div className="absolute bottom-12 left-10 p-8 bg-black/30 backdrop-blur-md border border-white/10 rounded-xl max-w-xl">
            <h1 className="text-5xl font-bold text-white mb-4 tracking-wider">{heroMovie.title}</h1>
            <p className="text-slate-300 text-sm line-clamp-3 mb-6">{heroMovie.overview}</p>
            <button onClick={() => handleMovieClick(heroMovie)} className={`px-8 py-3 ${theme.bgAccent} text-black font-bold uppercase tracking-widest hover:bg-white transition-all`}>Fragman / Detay</button>
          </div>
        </section>
      )}
      
      <div className="container mx-auto px-6 pb-16">
        
        {/* ARAMA BÖLÜMÜ */}
        <section className="py-12 px-6 mb-12">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Ne izlemek istersin?</h2>
            <p className="text-slate-400">Binlerce film arasından saniyeler içinde bul.</p>
          </div>
          
          <div className="max-w-xl mx-auto relative group">
            <div className={`absolute -inset-1 ${theme.bgAccent} rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500`}></div>
            <input
              type="text"
              placeholder="Film, oyuncu veya yönetmen ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`relative w-full bg-cyber-metal border border-white/10 text-white placeholder-slate-500 rounded-lg py-5 px-6 focus:outline-none focus:${theme.accent} shadow-xl`}
            />
          </div>
        </section>

        {/* KATEGORİLER VE ARAMA SONUÇLARI */}
        <div className="space-y-12">
          {searchTerm !== '' ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {filteredMovies.map((movie: any) => (
                <div key={movie.id} className="cyber-panel group cursor-pointer transition-transform hover:scale-105" onClick={() => handleMovieClick(movie)}>
                  <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} className="w-full rounded-lg" alt={movie.title} />
                </div>
              ))}
            </div>
          ) : (
            categories.map((genreId) => (
              <div key={genreId}>
                <h2 className={`text-2xl font-bold text-white mb-6 uppercase tracking-[0.2em] border-l-4 ${theme.accent} pl-4`}>{genreMap[genreId]}</h2>
                <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
                  {movies.filter((m: any) => m.genre_ids?.includes(genreId)).map((movie: any) => (
                    <div key={movie.id} className="min-w-[200px] w-[200px] cyber-panel group cursor-pointer transition-transform hover:scale-105" onClick={() => handleMovieClick(movie)}>
                      <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} className="w-full h-full object-cover rounded-lg" alt={movie.title} />
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* DETAY MODALI */}
        {selectedMovie && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className={`bg-cyber-metal border-2 ${theme.accent} p-8 rounded-xl max-w-3xl w-full relative max-h-[90vh] overflow-y-auto`}>
              <div className="flex justify-end mb-2 sticky top-0 z-10 bg-cyber-metal/80 backdrop-blur-sm p-2 rounded">
                <button onClick={() => setSelectedMovie(null)} className={`${theme.text} font-bold hover:text-white transition-colors`}>[ KAPAT ]</button>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">{selectedMovie.title}</h2>
              <div className="aspect-video w-full mb-6 bg-black rounded-lg overflow-hidden flex items-center justify-center">
                {selectedMovie.trailerKey ? (
                  <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${selectedMovie.trailerKey}`} allowFullScreen></iframe>
                ) : (
                  <p className="text-slate-500">Fragman bulunamadı.</p>
                )}
              </div>
              <p className="text-slate-400 mb-6">{selectedMovie.overview}</p>
              <button onClick={() => { addToWatchlist(selectedMovie); alert('Listeye eklendi!'); }} className={`w-full py-3 mb-8 ${theme.bgAccent} text-black font-bold uppercase hover:bg-white transition-all`}>İzleme Listeme Ekle</button>
              <h3 className={`text-lg font-bold text-white mb-4 uppercase tracking-widest border-b ${theme.accent} pb-2`}>Benzer Filmler</h3>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {movies.filter((m: any) => m.genre_ids?.some((id: number) => selectedMovie.genre_ids?.includes(id)) && m.id !== selectedMovie.id).map((movie: any) => (
                  <div key={movie.id} className="min-w-[120px] cursor-pointer hover:opacity-80" onClick={() => handleMovieClick(movie)}>
                    <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} className="rounded-md w-full" alt={movie.title} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}