import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTriviaStore } from '@/store/triviaStore';

interface TriviaCTAProps {
  articleId: string;
}

export const TriviaCTA: React.FC<TriviaCTAProps> = ({ articleId }) => {
  const startTrivia = useTriviaStore((state) => state.startTrivia);

  return (
    <Card className="bg-blue-600 text-white mt-8">
      <CardHeader>
        <CardTitle>¡Pon a prueba tus conocimientos!</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4">¿Crees que has entendido bien la noticia? Responde a unas preguntas y gana puntos.</p>
        <Button onClick={() => startTrivia(articleId)} size="lg" className="bg-white text-blue-600 hover:bg-gray-200 w-full">
          Comenzar Trivia
        </Button>
      </CardContent>
    </Card>
  );
};
