import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useComments } from '../hooks/useComments';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface CommentFormProps {
  articleId: string;
}

export const CommentForm: React.FC<CommentFormProps> = ({ articleId }) => {
  const [content, setContent] = useState('');
  const user = useAuthStore((state) => state.session?.user);
  const { postComment } = useComments(articleId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !user) return;

    console.log('Submitting comment with user:', user);
    postComment({ articleId, content, userId: user.id });
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Escribe tu comentario..."
        rows={3}
      />
      <Button type="submit" disabled={!content.trim()}>
        Publicar Comentario
      </Button>
    </form>
  );
};
