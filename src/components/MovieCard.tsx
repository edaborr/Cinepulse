import { supabase } from '../lib/supabaseClient';

export const addToWatchlist = async (movie: any) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return alert("Lütfen giriş yap!");

  const { error } = await supabase
    .from('watchlist')
    .insert([{ 
      user_id: user.id, 
      movie_id: movie.id, 
      title: movie.title, 
      poster_path: movie.poster_path 
    }]);

  if (error) console.error("Hata:", error);
  else alert("Listene eklendi!");
};