import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useComments } from '../hooks/useComments';
import { CommentForm } from './CommentForm';
import { Skeleton } from '@/components/ui/skeleton';

interface CommentsSectionProps {
  articleId: string;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({ articleId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { comments, isLoading } = useComments(articleId);
  const user = useAuthStore((state) => state.session?.user);

  return (
    <div className="mt-12">
      <button onClick={() => setIsOpen(!isOpen)} className="text-xl font-bold w-full text-left flex justify-between items-center">
        <span>Comentarios ({comments?.length || 0})</span>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {isOpen && (
        <div className="mt-4">
          {user ? <CommentForm articleId={articleId} /> : <p className="my-4 p-4 bg-secondary rounded-md">Inicia sesión para dejar un comentario.</p>}
          <div className="mt-6 space-y-6">
            {isLoading && <div className="space-y-4"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>}
            {comments?.map((comment) => (
              <div key={comment.id} className="flex gap-4">
                <img src={comment.avatar_url || ''} alt={comment.username} className="w-10 h-10 rounded-full bg-muted" />
                <div className="flex-1">
                  <p className="font-semibold text-sm">{comment.username}</p>
                  <p className="text-foreground">{comment.content}</p>
                  <p className="text-xs text-muted-foreground mt-1">{new Date(comment.created_at).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
