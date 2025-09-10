
import { useParams } from 'react-router-dom';
import { NewsDetailView } from '../features/news/components/NewsDetailView';
import { CommentsSection } from '@/features/comments/components/CommentsSection';

export const NewsDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <div>No se encontró el ID de la noticia.</div>;
  }

  return (
    <div>
      <NewsDetailView articleId={id} />
      <CommentsSection articleId={id} />
    </div>
  );
};