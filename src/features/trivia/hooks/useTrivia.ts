import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/config/supabaseClient';
import type { Trivia } from '../types';

const fetchTriviaForArticle = async (articleId: string): Promise<Trivia | null> => {
  const { data, error } = await supabase.rpc('get_trivia_for_article', { 
    article_id_param: parseInt(articleId, 10) 
  });

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }

  console.log('Raw data from RPC:', data);

  if (!data || data.length === 0) {
    return null; // No trivia found
  }

  // Transform the flat data into a nested structure
  const transformedData: Trivia = {
    trivia_id: data[0].trivia_id,
    trivia_title: data[0].trivia_title,
    questions: data.map((q: any) => ({
      question_id: q.question_id,
      question_text: q.question_text,
      options: Array.isArray(q.options) ? q.options : Object.values(q.options),
      correct_option: q.correct_option,
    })),
  };

  return transformedData;
};

export const useTrivia = (articleId: string | null) => {
  return useQuery<Trivia | null, Error>({
    queryKey: ['trivia', articleId],
    queryFn: () => fetchTriviaForArticle(articleId!),
    enabled: !!articleId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  });
};
