import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card';
import type { Database } from '@/types/database.types';

type NewsArticle = Database['public']['Tables']['news_articles']['Row'];

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  const publishedDate = article.created_at ? new Date(article.created_at) : null;
  const displayDate =
    publishedDate && !isNaN(publishedDate.getTime())
      ? publishedDate.toLocaleDateString()
      : 'Fecha no disponible';

  // Usamos una imagen de placeholder si no existe image_url
  const imageUrl = article.image_url || `https://via.placeholder.com/400x200?text=Veritas`;

  return (
    <Link to={`/news/${article.id}`} className="block hover:scale-105 transition-transform duration-200 h-full">
      <Card className="flex flex-col h-full overflow-hidden">
        <img src={imageUrl} alt={article.title} className="w-full h-40 object-cover" />
        <div className="flex flex-col flex-grow p-4">
          <CardTitle className="text-lg line-clamp-2 mb-2">{article.title}</CardTitle>
          <CardContent className="p-0 flex-grow">
            <p className="text-sm text-muted-foreground line-clamp-3">{article.content}</p>
          </CardContent>
          <CardFooter className="p-0 mt-4 text-xs text-muted-foreground">
            <span>Fuente desconocida</span>
            <span className="mx-2">•</span>
            <span>{displayDate}</span>
          </CardFooter>
        </div>
      </Card>
    </Link>
  );
};