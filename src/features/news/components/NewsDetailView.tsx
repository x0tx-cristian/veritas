import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNewsDetail } from '../hooks/useNewsDetail.ts';
import { Button } from '../../../components/ui/button.tsx';
import { TriviaCTA } from '../../trivia/components/TriviaCTA.tsx';

interface NewsDetailViewProps {
  articleId: string;
}

export const NewsDetailView: React.FC<NewsDetailViewProps> = ({ articleId }) => {
  const { data: article, isLoading, isError, error } = useNewsDetail(articleId);
  const navigate = useNavigate();

  if (isLoading) {
    // Podríamos crear un skeleton para la vista de detalle también
    return <div>Cargando noticia...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  if (!article) {
    return <div>Noticia no encontrada.</div>;
  }

  const imageUrl = article.image_url || `https://via.placeholder.com/800x400?text=Veritas`;

  return (
    <div>
      <Button onClick={() => navigate(-1)} variant="outline" className="mb-6">
        &larr; Volver
      </Button>
      <article className="prose lg:prose-xl mx-auto">
        <h1>{article.title}</h1>
        <figure>
          <img src={imageUrl} alt={article.title} className="w-full h-auto rounded-lg" />
        </figure>
        <p>{article.content}</p>
      </article>
      <TriviaCTA articleId={String(article.id)} />
    </div>
  );
};