import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useTriviaStore } from '@/store/triviaStore';
import { useTrivia } from '../hooks/useTrivia';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/config/supabaseClient';

export const TriviaModal = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.session?.user);
  const {
    isTriviaOpen,
    activeArticleId,
    closeTrivia,
    score,
    incrementScore,
  } = useTriviaStore();
  const { data: trivia, isLoading, isError, error } = useTrivia(activeArticleId);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    // Reset state when modal is closed or article changes
    if (!isTriviaOpen) {
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  }, [isTriviaOpen]);

  const handleAnswer = (selectedIndex: number) => {
    if (isAnswered || !trivia) return;

    setSelectedAnswer(selectedIndex);
    setIsAnswered(true);

    const correctOptionIndex = trivia?.questions[currentQuestionIndex].correct_option.charCodeAt(0) - 97; // a=0, b=1, c=2

    if (selectedIndex === correctOptionIndex) {
      incrementScore();
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleClose = async () => {
    if (currentQuestionIndex >= (trivia?.questions.length || 0)) {
      const { error } = await supabase.rpc('add_points_to_profile', { points_to_add: score });
      if (error) {
        console.error('Error adding points:', error);
      }
      queryClient.invalidateQueries({ queryKey: ['user-points', user?.id] });
    }
    closeTrivia();
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      );
    }

    if (isError) {
      return <p className="text-red-500">Error al cargar la trivia: {error.message}</p>;
    }

    if (!trivia || trivia.questions.length === 0) {
      return <p>No hay trivia disponible para este artículo.</p>;
    }

    if (currentQuestionIndex >= trivia.questions.length) {
      return (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">¡Trivia Completada!</h2>
          <p className="text-lg mb-4">Tu puntuación final es:</p>
          <p className="text-4xl font-bold mb-6">{score} / {trivia.questions.length}</p>
          <Button onClick={handleClose} size="lg">Cerrar y guardar puntos</Button>
        </div>
      );
    }

    const question = trivia.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / trivia.questions.length) * 100;

    return (
      <div>
        <div className="flex justify-between items-center mb-4">
          <Progress value={progress} className="w-full mr-4" />
          <div className="text-lg font-bold">Puntos: {score}</div>
        </div>
        <p className="text-sm text-muted-foreground">Pregunta {currentQuestionIndex + 1} de {trivia.questions.length}</p>
        <h3 className="text-xl font-semibold my-4">{question.question_text}</h3>
        <div className="grid grid-cols-1 gap-4">
          {question.options.map((option, index) => {
            const correctOptionIndex = trivia?.questions[currentQuestionIndex].correct_option.charCodeAt(0) - 97; // a=0, b=1, c=2
            const isCorrect = index === correctOptionIndex;
            const isSelected = index === selectedAnswer;
            let buttonClass = "";
            if (isAnswered) {
              if (isCorrect) {
                buttonClass = "bg-green-500 hover:bg-green-600";
              } else if (isSelected) {
                buttonClass = "bg-red-500 hover:bg-red-600";
              }
            }

            return (
              <Button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                variant="outline"
                size="lg"
                className={`justify-start h-auto whitespace-normal ${buttonClass}`}>
                {option}
              </Button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isTriviaOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{trivia?.trivia_title || "Trivia"}</DialogTitle>
          <DialogDescription>
            Pon a prueba tus conocimientos sobre la noticia.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {renderContent()}
        </div>
        {isAnswered && currentQuestionIndex < (trivia?.questions.length || 0) && (
          <DialogFooter>
            <Button onClick={handleNextQuestion}>Siguiente Pregunta</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};
