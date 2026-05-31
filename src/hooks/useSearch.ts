// src/hooks/useSearch.ts
import { useState, useEffect } from 'react';

export const useSearch = (query: string) => {
  const [results, setResults] = useState([]); // Varsayılan boş dizi
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query || query.length < 3) {
      setResults([]); // Arama kısa veya boşsa listeyi sıfırla
      return;
    }

    const fetchSearch = async () => {
  setLoading(true);
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/search/multi?api_key=eb4ed5fd72b8ff146c57dac05636743f&query=${encodeURIComponent(query)}&language=tr-TR`
    );
    const data = await res.json();
    console.log("API Cevabı:", data); // <-- BURAYA BAK
    setResults(data.results || []);
  } catch (err) {
    console.error("Arama hatası:", err);
  }
  setLoading(false);
};

    const timer = setTimeout(fetchSearch, 500);
    return () => clearTimeout(timer);
  }, [query]);

  return { results, loading };
};