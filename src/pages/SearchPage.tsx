import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { useSearch } from '../hooks/useSearch';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const { results, loading } = useSearch(query);

  return (
    <div className="min-h-screen bg-cyber-bg pt-32 px-6">
      <Navbar />
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8 tracking-widest uppercase">Gelişmiş Arama</h1>
        
        <input 
          className="w-full bg-cyber-metal p-5 rounded-lg border border-cyber-metal-light text-white focus:border-cyber-accent focus:outline-none transition-all"
          placeholder="Film, yönetmen veya oyuncu ara..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {loading && <p className="text-cyber-accent mt-4 animate-pulse">Aranıyor...</p>}

        {/* results dizisini güvenli bir şekilde kontrol ediyoruz */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
  {Array.isArray(results) && results.length > 0 ? (
    results.map((item: any) => (
      <div key={item.id} className="bg-[#1e293b] p-2 rounded-lg border border-[#334155]">
        {item.poster_path ? (
          <img 
            src={`https://image.tmdb.org/t/p/w200${item.poster_path}`} 
            className="w-full h-48 object-cover rounded"
            alt={item.title || item.name}
          />
        ) : (
          <div className="w-full h-48 bg-gray-800 flex items-center justify-center text-gray-500 text-xs">Görsel Yok</div>
        )}
        <p className="text-white mt-2 truncate text-xs px-1">{item.title || item.name}</p>
      </div>
    ))
  ) : (
    !loading && <p className="text-gray-500 col-span-full text-center">Sonuç bulunamadı.</p>
  )}
</div>
      </div>
    </div>
  );
}