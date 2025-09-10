import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/config/supabaseClient';
import type { Database } from '@/types/database.types';

// Definimos el tipo explícitamente aquí hasta que generemos los tipos de la DB
type NewsArticle = Database['public']['Tables']['news_articles']['Row'];

const fetchNews = async (): Promise<NewsArticle[]> => {
  const { data, error } = await supabase
    .from('news_articles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
};

export const useNews = () => {
  return useQuery<NewsArticle[], Error>({
    queryKey: ['news'],
    queryFn: fetchNews,
  });
};