import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { supabase } from './lib/supabaseClient';
import Home from './pages/Home';
import PopularMovies from './pages/PopularMovies';
import SearchPage from './pages/SearchPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/Auth';
import { ThemeProvider, useTheme } from './context/ThemeContext';

// Yardımcı bileşen: Toaster'ın temaya göre renk değiştirmesi için
function ThemedToaster() {
  const { theme } = useTheme();
  return (
    <Toaster 
      theme="dark" 
      position="top-right" 
      toastOptions={{
        style: { 
          background: '#0f172a', 
          border: `1px solid ${theme.accent.replace('border-', '')}`, // Temaya göre border rengi
          color: '#fff' 
        }
      }} 
    />
  );
}

export default function App() {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <ThemedToaster />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/popular" element={<PopularMovies />} />
          <Route path="/search" element={<SearchPage />} />
          
          <Route path="/auth" element={session ? <Navigate to="/profile" /> : <AuthPage />} />
          <Route path="/profile" element={session ? <ProfilePage /> : <Navigate to="/auth" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}