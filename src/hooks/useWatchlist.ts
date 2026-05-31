import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { toast } from 'sonner';

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Verileri çek
  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('watchlist')
        .select('*')
        .eq('user_id', user.id);
      
      if (error) throw error;
      if (data) setWatchlist(data);
    } catch (error) {
      console.error("Veri çekme hatası:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  // Ekleme fonksiyonu
  const addToWatchlist = async (movie: any) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error("Sisteme giriş yapmalısın!");
      return;
    }

    // Zaten var mı kontrolü
    const isAlreadyAdded = watchlist.some(item => item.movie_id === movie.id);
    if (isAlreadyAdded) {
      toast.error("Bu film zaten izleme listenizde mevcut.");
      return;
    }

    const { error } = await supabase
      .from('watchlist')
      .insert([{ 
        user_id: user.id, 
        movie_id: movie.id, 
        title: movie.title, 
        poster_path: movie.poster_path 
      }]);

    if (error) {
      toast.error("Sinyal hatası: Listeye eklenemedi.");
    } else {
      toast.success("Film izleme listesine yüklendi.", {
        description: `${movie.title} veritabanına senkronize edildi.`,
      });
      fetchWatchlist();
    }
  };

  // Silme fonksiyonu
  const removeFromWatchlist = async (id: any) => {
    const { error } = await supabase
      .from('watchlist')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error("Sinyal hatası: Kaldırılamadı.");
    } else {
      setWatchlist((prev) => prev.filter((item) => item.id !== id));
      toast.success("Film listeden silindi.");
    }
  };

  return { watchlist, addToWatchlist, removeFromWatchlist, loading };
};