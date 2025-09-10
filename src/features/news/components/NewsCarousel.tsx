
import { useNews } from '../hooks/useNews';
import { NewsCard } from './NewsCard';
import { NewsCardSkeleton } from './NewsCardSkeleton';

export const NewsCarousel = () => {
  const { data: news, isLoading, isError, error } = useNews();

  if (isLoading) {
    return (
      <section>
        <h2 className="text-3xl font-bold mb-6">Últimas Noticias</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Mostramos 6 skeletons para dar una buena impresión de carga */}
          {Array.from({ length: 6 }).map((_, i) => (
            <NewsCardSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return <div>Error al cargar las noticias: {error.message}</div>;
  }

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Últimas Noticias</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news?.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};