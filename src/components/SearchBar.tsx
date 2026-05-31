export const SearchBar = () => {
  return (
    <div className="w-full max-w-2xl mx-auto mt-28 px-4">
      <div className="relative group">
        {/* Çubuğun arkasındaki o hafif parıltı (glow efekti) */}
        <div className="absolute -inset-0.5 bg-cyan-500/20 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
        
        {/* Ana giriş alanı */}
        <input
          type="text"
          placeholder="Hadi, bir film bul..."
          className="relative w-full bg-[#0a0f1e]/80 border border-cyan-500/30 text-white placeholder-slate-500 rounded-lg py-4 px-6 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300"
        />
      </div>
    </div>
  );
};