import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/config/supabaseClient';
import type { Comment } from '../types';

const fetchComments = async (articleId: string): Promise<Comment[]> => {
  const { data, error } = await supabase.rpc('get_comments_for_article', { p_article_id: parseInt(articleId, 10) });

  if (error) {
    throw new Error(error.message);
  }
  return data || [];
};

const addComment = async ({ articleId, content, userId }: { articleId: string; content: string; userId: string }) => {
  const { data, error } = await supabase.from('comments').insert([{ article_id: parseInt(articleId, 10), content, user_id: userId }]);

  if (error) {
    console.error('Error adding comment:', error);
    throw new Error(error.message);
  }
  return data;
};

export const useComments = (articleId: string) => {
  const queryClient = useQueryClient();

  const { data: comments, isLoading, isError } = useQuery<Comment[], Error>({
    queryKey: ['comments', articleId],
    queryFn: () => fetchComments(articleId),
  });

  const { mutate: postComment } = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', articleId] });
    },
  });

  return { comments, isLoading, isError, postComment };
};
