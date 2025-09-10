import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { supabase } from './config/supabaseClient';
import { useAuthStore } from './store/authStore';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { TriviaModal } from './features/trivia/components/TriviaModal';

function App() {
  const setSession = useAuthStore((state) => state.setSession);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [setSession]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-24 container mx-auto p-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />
        </Routes>
      </main>
      <TriviaModal />
    </div>
  );
}

export default App;