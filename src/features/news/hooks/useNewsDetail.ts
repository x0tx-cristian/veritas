import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/config/supabaseClient';
import type { Database } from '@/types/database.types';

type NewsArticle = Database['public']['Tables']['news_articles']['Row'];

const fetchNewsDetail = async (id: string): Promise<NewsArticle | null> => {
  const { data, error } = await supabase
    .from('news_articles')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    // Si el error es porque no se encontró la fila, devolvemos null.
    if (error.code === 'PGRST116') {
      return null;
    }
    throw new Error(error.message);
  }

  return data;
};

export const useNewsDetail = (id: string) => {
  return useQuery<NewsArticle | null, Error>({
    queryKey: ['news', id],
    queryFn: () => fetchNewsDetail(id),
  });
};