import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // AuthPage.tsx içerisindeki handleAuth fonksiyonu
if (isSignUp) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return alert(error.message);

  if (data.user) {
    // BURASI ÇOK ÖNEMLİ: username değişkeninin state'ten geldiğini doğrula
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert([ // .insert yerine .upsert kullanarak çakışmaları önle
        { 
          id: data.user.id, 
          username: username.trim() !== "" ? username : "Cyber_User", // Boşsa isim ata
          birth_date: birthDate 
        }
      ]);
    
    if (profileError) {
      console.error("Profil oluşturma hatası:", profileError);
    }
  }

    } else {
      // 3. Giriş Yapma İşlemi
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      
      if (error) {
        alert(error.message);
      } else {
        window.location.href = '/profile'; // Giriş sonrası profil sayfasına yönlendir
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center p-6">
      <form onSubmit={handleAuth} className="w-full max-w-md bg-cyber-metal p-8 rounded-xl border border-cyber-accent text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Cinepulse</h2>
        
        <input className="w-full p-3 mb-4 bg-black/40 border border-cyber-accent rounded" type="email" placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full p-3 mb-4 bg-black/40 border border-cyber-accent rounded" type="password" placeholder="Şifre" required onChange={(e) => setPassword(e.target.value)} />

        {isSignUp && (
          <>
            <input className="w-full p-3 mb-4 bg-black/40 border border-cyber-accent rounded" placeholder="Kullanıcı Adı" onChange={(e) => setUsername(e.target.value)} />
            <input className="w-full p-3 mb-4 bg-black/40 border border-cyber-accent rounded" type="date" onChange={(e) => setBirthDate(e.target.value)} />
          </>
        )}

        <button 
          disabled={loading} 
          className="w-full p-3 bg-cyan-500 rounded font-bold hover:bg-cyan-400 transition-colors disabled:opacity-50"
        >
          {loading ? 'İŞLENİYOR...' : (isSignUp ? 'KAYIT OL' : 'GİRİŞ YAP')}
        </button>
        
        <p className="mt-4 text-sm cursor-pointer text-center hover:text-cyan-400" onClick={() => setIsSignUp(!isSignUp)}>
          {isSignUp ? 'Zaten hesabın var mı? Giriş yap.' : 'Hesabın yok mu? Kayıt ol.'}
        </p>
      </form>
    </div>
  );
}