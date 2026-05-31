import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-12 py-6 flex justify-between items-center bg-black/60 backdrop-blur-md border-b border-white/5">
      <Link to="/" className="text-3xl font-bold text-white tracking-[0.2em] uppercase italic">
        CINEPULSE
      </Link>

      <div className="flex gap-8 text-[13px] font-medium tracking-[0.2em] text-white/70 uppercase">
        <Link to="/" className="hover:text-cyan-400 cursor-pointer transition-colors duration-300">Filmler</Link>
        <Link to="/popular" className="hover:text-cyan-400 cursor-pointer transition-colors duration-300">Popüler</Link>
        {/* Burayı /auth olarak değiştirdik */}
        <Link to="/auth" className="hover:text-cyan-400 cursor-pointer transition-colors duration-300">Hesabım</Link>
      </div>
    </nav>
  );
};