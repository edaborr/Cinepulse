import { Navbar } from '../components/Navbar';
import { useWatchlist } from '../hooks/useWatchlist';
import { useProfile } from '../hooks/useProfile';
import { useTheme } from '../context/ThemeContext'; // Global tema hook'u
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';

export default function ProfilePage() {
  const { watchlist, removeFromWatchlist, loading: watchlistLoading } = useWatchlist();
  const { profile, loading: profileLoading } = useProfile();
  
  // Global tema hook'unu kullanıyoruz
// ProfilePage.tsx
  const { theme, setTheme, themeOptions } = useTheme();
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload(); 
  };

  const stats = [
    { label: 'İzleme Listesi', value: watchlist.length },
    { label: 'Başarı Seviyesi', value: profile?.level || 'ELİT' },
    { label: 'Kullanıcı Rank', value: profile?.rank || '5' },
  ];

  return (
    <div className={`min-h-screen ${theme.bg} text-slate-200 transition-colors duration-500`}>
      <Navbar />
      
      <div className="container mx-auto px-6 pt-32 pb-16">
        
        {/* ÜST PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className={`lg:col-span-2 cyber-panel p-8 flex items-center gap-6 border-l-4 ${theme.accent}`}>
            <div className={`w-24 h-24 bg-black/40 rounded-2xl flex items-center justify-center border ${theme.accent} overflow-hidden`}>
              <img 
                src={`https://api.dicebear.com/9.x/bottts/svg?seed=${profile?.username || 'Cyber_User'}`} 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white uppercase tracking-widest">
                {profile?.username || "Cyber_Agent_01"}
              </h1>
              <p className={`font-mono mt-1 ${theme.text}`}>RANK: Level 5 - Elite Watcher</p>
              <div className="flex gap-4 mt-4">
                <span className="text-xs border border-slate-700 px-3 py-1 rounded bg-black/20">Neon Modu: AÇIK</span>
                <span className="text-xs border border-slate-700 px-3 py-1 rounded bg-black/20">Bölge: IST</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((s, i) => (
              <div key={i} className={`cyber-panel p-4 flex flex-col items-center justify-center border ${theme.accent}`}>
                <span className="text-2xl font-bold text-white">{s.value}</span>
                <span className="text-[10px] uppercase text-slate-500">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* İZLEME LİSTESİ */}
        <h2 className="text-xl font-bold text-white mb-6 uppercase tracking-[0.2em] flex items-center gap-3">
           <span className={`w-2 h-6 ${theme.bgAccent}`}></span> İzleme Listem
        </h2>
        
        {watchlistLoading ? (
          <div className="text-center animate-pulse py-16">SİSTEM VERİLERİ ÇEKİLİYOR...</div>
        ) : (
          <motion.div layout className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {watchlist.length > 0 ? (
              watchlist.map((movie) => (
                <motion.div layout key={movie.id} className={`cyber-panel p-2 relative group overflow-hidden rounded-lg cursor-pointer border ${theme.accent}`}>
                  <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} className="w-full rounded transition-transform duration-500 group-hover:scale-110" alt={movie.title} />
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <button onClick={(e) => { e.stopPropagation(); removeFromWatchlist(movie.id); }} className="bg-red-500/10 border border-red-500 text-red-500 px-3 py-1.5 rounded text-[10px] uppercase tracking-wider font-bold hover:bg-red-600 hover:text-white transition-all transform hover:scale-105">
                      Sistemi Sil
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-800 rounded-xl text-slate-600">
                [ İzleme listesi boş. ]
              </div>
            )}
          </motion.div>
        )}

        {/* SİSTEM TERCİHLERİ */}
        <div className="mt-16 border-t border-slate-800 pt-10">
          <h2 className="text-xl font-bold text-white mb-6 uppercase tracking-[0.2em]">Sistem Tercihleri</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-cyber-metal rounded-lg border border-slate-800 hover:border-cyber-accent transition-colors">
              <h3 className="text-white font-bold mb-2">Bildirimler</h3>
              <p className="text-sm text-slate-400">Yeni film yayınlarında sinyal al.</p>
            </div>

            <div className={`p-6 bg-cyber-metal rounded-lg border border-slate-800 transition-colors cursor-pointer group ${theme.accent}`}>
              <h3 className={`font-bold mb-2 ${theme.text} transition-colors`}>Neon Renk Teması</h3>
              <div className="flex gap-2 mt-2">
                {Object.entries(themeOptions).map(([name, colors]) => (
                  <div 
                    key={name} 
                    className={`w-6 h-6 rounded-full border-2 ${colors.accent} bg-black/50 cursor-pointer hover:scale-110 transition-transform`} 
                    onClick={() => setTheme(colors)}
                  />
                ))}
              </div>
            </div>
            
            <button onClick={handleSignOut} className="p-6 bg-red-500/10 rounded-lg border border-red-900/50 hover:border-red-500 transition-colors flex flex-col justify-center items-center group">
              <h3 className="text-red-500 font-bold mb-2 group-hover:text-white">Oturumu Kapat</h3>
              <p className="text-sm text-red-900 group-hover:text-red-400">Sistemden çıkış yap.</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}